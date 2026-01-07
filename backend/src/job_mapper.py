JOB_FUNCTIONS = {
    "Sales": ["sales", "account", "business development", "ae", "sdr"],
    "Marketing": ["marketing", "growth", "seo", "content", "brand"],
    "IT": ["engineer", "developer", "software", "it", "tech", "data", "sysadmin"],
    "HR": ["hr", "human resource", "talent", "recruiter", "people"],
    "Leadership": ["cto", "ceo", "founder", "director", "vp", "president", "chief"]
}

def map_job_title(title):
    if not isinstance(title, str):
        return "Unknown", 0.0
        
    title_lower = title.lower()
    for function, keywords in JOB_FUNCTIONS.items():
        if any(word in title_lower for word in keywords):
            return function, 0.9
    return "Other", 0.5
