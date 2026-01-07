import requests
import json



def classify_job_titles(job_titles):
    """
    Classifies a list of job titles into standard job functions using Groq Llama3.
    Returns a list of dicts: { "job_function": "Engineering", "job_titles": ["Civil Eng", "Software Dev"], "count": 2 }
    """
    
    unique_titles = list(set([t for t in job_titles if t and str(t).strip()]))
    
    # Chunking to avoid token limits (though Llama3-70b has 8k, let's correspond to ~500 items per chunk if needed)
    # For now, simplistic approach: one batch if small, or loop. 
    # Let's try one batch first, assuming < 1000 unique titles typical for demo.
    
    prompt = f"""
    You are an AI Job Classifer. Classify the following job titles into these standard categories:
    [Engineering, Management, Sales, R&D, Marketing, Accounting/Finance, Business Development, Legal, Education, Medical/Health, Production/Manufacturing, Admin, Operations, HR, Customer Service, IT, Design, Other]
    
    Rules:
    - "SDE", "Software Developer" -> "Engineering"
    - "Director of Sales" -> "Sales"
    - "Civil Engineering Consultant" -> "Engineering"
    - Be precise.
    
    Input Titles:
    {json.dumps(unique_titles)}
    
    Output strictly valid JSON with this format:
    {{
        "mappings": [
            {{ "title": "Job Title 1", "function": "Category 1" }},
            ...
        ]
    }}
    """
    
 
    
    payload = {
        "model": "llama3-70b-8192",
        "messages": [
            {"role": "system", "content": "You are a precise job classification assistant. Output ONLY JSON."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0,
        "response_format": {"type": "json_object"}
    }
    
    try:
        response.raise_for_status()
        result = response.json()
        content = result['choices'][0]['message']['content']
        parsed = json.loads(content)
        mappings = parsed.get("mappings", [])
        
        # Group by function
        grouped = {}
        for m in mappings:
            func = m.get("function", "Other")
            title = m.get("title")
            if func not in grouped:
                grouped[func] = []
            grouped[func].append(title)
            
        # Format for frontend
        output_summary = []
        for func, titles in grouped.items():
            output_summary.append({
                "job_function": func,
                "job_titles": titles,
                "count": len(titles) # Note: this is unique title count in this group. 
                                     # To get record count we'd need to map back to original df count.
                                     # But frontend logic assumes "job_titles" list. 
                                     # We will return the unique list here, frontend can sum unique counts
                                     # OR we should preserve original counts. 
                                     # Given the input was just a list, let's return uniques for now.
            })
            
        return output_summary

    except Exception as e:
        print(f"Groq API Error: {e}")
        # Fallback: everything is "Unclassified"
        return [{"job_function": "Unclassified", "job_titles": unique_titles, "count": len(unique_titles)}]
