import os
from datetime import datetime

def analyze_metadata(file_path: str) -> dict:
    """
    Analyze file metadata including size and timestamps.
    
    Args:
        file_path (str): Path to the file.
        
    Returns:
        dict: {"file_type": str, "file_size": str, "created_date": str, "modified_date": str}
    """
    try:
        stat = os.stat(file_path)
        ext = file_path.rsplit('.', 1)[-1].lower()
        
        file_type = "PDF Document" if ext == 'pdf' else f"Image ({ext.upper()})"
        
        # Convert size to readable format
        size_bytes = stat.st_size
        if size_bytes < 1024:
            size_str = f"{size_bytes} B"
        elif size_bytes < 1024 * 1024:
            size_str = f"{size_bytes / 1024:.2f} KB"
        else:
            size_str = f"{size_bytes / (1024 * 1024):.2f} MB"
            
        created_date = datetime.fromtimestamp(stat.st_ctime).isoformat()
        modified_date = datetime.fromtimestamp(stat.st_mtime).isoformat()
        
        return {
            "file_type": file_type,
            "file_size": size_str,
            "created_date": created_date,
            "modified_date": modified_date
        }
    except Exception as e:
        print(f"Metadata Analysis Error: {e}")
        return {
            "file_type": "Unknown",
            "file_size": "Unknown",
            "created_date": "Unknown"
        }
