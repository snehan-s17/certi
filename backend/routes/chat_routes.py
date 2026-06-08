import os
from flask import Blueprint, request, jsonify

chat_bp = Blueprint("chat", __name__, url_prefix="/api/chat")

# Attempt to load RAG dependencies
try:
    import faiss
    from sentence_transformers import SentenceTransformer
    import numpy as np
    RAG_AVAILABLE = True
except Exception:
    RAG_AVAILABLE = False

# Load Knowledge Base
KB_PATH = os.path.abspath(os.path.join(os.path.dirname(os.path.dirname(__file__)), "knowledge_base", "certiguard_knowledge_base.md"))

def load_knowledge_base():
    if os.path.exists(KB_PATH):
        try:
            with open(KB_PATH, "r", encoding="utf-8") as f:
                content = f.read()
                print("[CHATBOT] Knowledge base loaded successfully", flush=True)
                return content
        except Exception as e:
            print(f"[CHATBOT ERROR] Failed to read knowledge base file: {e}", flush=True)
            return ""
    else:
        print(f"[CHATBOT ERROR] Knowledge base file not found at {KB_PATH}", flush=True)
        return ""

kb_content = load_knowledge_base()

# Parse Knowledge Base into top-level sections
# Handles both # and ## headings. Each # heading becomes a top-level section
# that includes all ## sub-sections within it. Standalone ## sections (before
# any # heading) are also captured as their own top-level sections.
import re

def parse_sections(text):
    """Parse knowledge base into a flat dictionary of top-level sections.
    
    - Lines starting with '# ' (h1) start a new top-level section.
    - Lines starting with '## ' (h2) that appear BEFORE the first h1,
      or that appear directly under the document-level h1 (like '# CertiGuard AI Knowledge Base'),
      are treated as their own standalone top-level sections.
    - Lines starting with '## ' INSIDE a non-document h1 section are included
      as part of that h1 section's content.
    """
    sections = {}
    raw_titles = {}
    if not text:
        return sections, raw_titles

    lines = text.split('\n')
    
    # First pass: identify all h1 sections and their line ranges
    h1_sections = []  # list of (title_normalized, raw_title, start_line, end_line)
    h2_standalone = []  # h2 sections that live outside meaningful h1 sections
    
    # The very first h1 is typically the document title (e.g. "# CertiGuard AI Knowledge Base")
    # h2 sections under the document title h1 should be standalone
    first_h1_index = None
    document_title_h1_end = None
    
    h1_indices = []
    for i, line in enumerate(lines):
        if line.startswith('# ') and not line.startswith('## '):
            h1_indices.append(i)
    
    if not h1_indices:
        # No h1 headings, parse all ## as standalone
        return _parse_h2_only(text)
    
    # First h1 is document title if it's on line 0 or 1
    first_h1_line = h1_indices[0]
    is_doc_title = first_h1_line <= 1
    
    # Build h1 ranges
    for idx, h1_line in enumerate(h1_indices):
        raw = lines[h1_line][2:].strip()
        normalized = raw.rstrip(':').strip().lower()
        end = h1_indices[idx + 1] - 1 if idx + 1 < len(h1_indices) else len(lines) - 1
        h1_sections.append((normalized, raw.rstrip(':').strip(), h1_line, end))
    
    for sec_norm, sec_raw, start, end in h1_sections:
        # Skip document title h1 — parse its ## children as standalone sections
        if start == first_h1_line and is_doc_title:
            _parse_h2_in_range(lines, start + 1, end, sections, raw_titles)
            continue
        
        # For real h1 sections, collect ALL content (including ## sub-headings)
        content_lines = []
        for i in range(start + 1, end + 1):
            ln = lines[i]
            if ln.strip() == '---':
                continue
            content_lines.append(ln)
        
        content = '\n'.join(content_lines).strip()
        if sec_norm in sections:
            sections[sec_norm] = sections[sec_norm] + '\n\n' + content
        else:
            sections[sec_norm] = content
            raw_titles[sec_norm] = sec_raw
    
    return sections, raw_titles

def _parse_h2_in_range(lines, start, end, sections, raw_titles):
    """Parse ## headings in a line range as standalone top-level sections."""
    current_title = None
    current_lines = []
    
    for i in range(start, end + 1):
        line = lines[i]
        if line.startswith('## '):
            if current_title is not None:
                content = '\n'.join(current_lines).strip()
                if current_title in sections:
                    sections[current_title] = sections[current_title] + '\n\n' + content
                else:
                    sections[current_title] = content
                    raw_titles[current_title] = raw_titles.get(current_title, current_title)
            raw = line[3:].strip()
            normalized = raw.rstrip(':').strip().lower()
            current_title = normalized
            if normalized not in raw_titles:
                raw_titles[normalized] = raw.rstrip(':').strip()
            current_lines = []
        elif line.strip() == '---':
            continue
        else:
            if current_title is not None:
                current_lines.append(line)
    
    if current_title is not None:
        content = '\n'.join(current_lines).strip()
        if current_title in sections:
            sections[current_title] = sections[current_title] + '\n\n' + content
        else:
            sections[current_title] = content
            raw_titles[current_title] = raw_titles.get(current_title, current_title)

def _parse_h2_only(text):
    """Fallback: parse only ## headings when no # headings exist."""
    sections = {}
    raw_titles = {}
    current_title = None
    current_lines = []
    
    for line in text.split('\n'):
        if line.startswith('## '):
            if current_title is not None:
                sections[current_title] = '\n'.join(current_lines).strip()
            raw = line[3:].strip()
            normalized = raw.rstrip(':').strip().lower()
            current_title = normalized
            raw_titles[normalized] = raw.rstrip(':').strip()
            current_lines = []
        else:
            if current_title is not None:
                current_lines.append(line)
    
    if current_title is not None:
        sections[current_title] = '\n'.join(current_lines).strip()
    
    return sections, raw_titles


sections_db, raw_titles_db = parse_sections(kb_content)

# Log parsed sections at startup
print(f"[CHATBOT] Parsed {len(sections_db)} sections: {list(raw_titles_db.values())}", flush=True)


def get_words(text):
    text_clean = re.sub(r'[^\w\s]', ' ', text.lower())
    return [w for w in text_clean.split() if w]

def singularize(word):
    w = word.lower().strip()
    if w.endswith('ies'):
        return w[:-3] + 'y'
    if w.endswith('s') and not w.endswith('ss') and len(w) > 2:
        return w[:-1]
    return w

def get_word_variants(word):
    """Return a set of singular/plural variants of a word."""
    w = word.lower().strip()
    variants = {w}
    if w.endswith('ies'):
        variants.add(w[:-3] + 'y')
    elif w.endswith('y'):
        variants.add(w[:-1] + 'ies')
        variants.add(w + 's')
    elif w.endswith('s') and not w.endswith('ss') and len(w) > 2:
        variants.add(w[:-1])
    else:
        if len(w) > 2:
            variants.add(w + 's')
    return variants


def score_section(query, sec_title, sec_content):
    """Score how well a section matches a query. Higher = better match."""
    q_words = get_words(query)
    if not q_words:
        return 0

    q_sing = [singularize(w) for w in q_words]
    s_words = get_words(sec_title)
    s_sing = [singularize(w) for w in s_words]

    score = 0

    # --- Title matching (highest weight) ---
    # Exact title match (all query words match all title words)
    if sorted(q_sing) == sorted(s_sing):
        score += 100

    # Query words found in title
    title_matches = 0
    for qw in q_sing:
        if qw in s_sing:
            score += 15
            title_matches += 1
        else:
            # Check singular/plural variants against title
            qv = get_word_variants(qw)
            if any(v in s_sing for v in qv):
                score += 12
                title_matches += 1

    # Bonus: if ALL query words matched in title
    if title_matches == len(q_sing) and title_matches > 0:
        score += 25

    # Bonus: proportion of title words covered by query
    if len(s_sing) > 0:
        title_coverage = title_matches / len(s_sing)
        score += int(title_coverage * 20)

    # Query is a contiguous substring of title (phrase match)
    q_phrase = " ".join(q_sing)
    s_phrase = " ".join(s_sing)
    if q_phrase in s_phrase or s_phrase in q_phrase:
        score += 30

    # --- Content matching (lower weight) ---
    content_words = get_words(sec_content)
    content_sing = set(singularize(w) for w in content_words)

    for qw in q_sing:
        if qw in content_sing:
            score += 3
        else:
            qv = get_word_variants(qw)
            if any(v in content_sing for v in qv):
                score += 2

    # --- Stem matching ---
    q_stems = set()
    for w in q_words:
        if len(w) > 3:
            q_stems.add(w[:4])
    for stem in q_stems:
        if any(stem in cw for cw in content_sing):
            score += 1

    return score


def find_best_section(query, sections):
    """Score ALL sections and return the one with the highest score."""
    best_section = None
    max_score = 0

    for sec_title, sec_content in sections.items():
        s = score_section(query, sec_title, sec_content)
        if s > max_score:
            max_score = s
            best_section = sec_title

    return best_section if max_score > 0 else None


@chat_bp.route("", methods=["POST"])
def chat():
    try:
        data = request.get_json() or {}
        user_message = data.get("message", "")

        if not user_message:
            return jsonify({"error": "Message is required.", "reply": "Message is required."}), 400

        print(f"[CHATBOT] Query: {user_message}", flush=True)

        matched_sec = find_best_section(user_message, sections_db)

        if matched_sec:
            print(f"[CHATBOT] Selected section: {raw_titles_db[matched_sec]}", flush=True)
            answer = sections_db[matched_sec]
        else:
            answer = "I couldn't find an answer in the knowledge base."

        return jsonify({"answer": answer, "reply": answer})

    except Exception as e:
        print("[CHATBOT ERROR]", str(e), flush=True)
        return jsonify({"answer": "I'm sorry, I encountered an error processing your request.", "reply": "I'm sorry, I encountered an error processing your request."})

