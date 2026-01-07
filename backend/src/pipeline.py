import pandas as pd
from src.validators import is_valid_email, is_missing
from src.corrector import suggest_domain_fix, suggest_company_fix, standardize_job_title, fix_invalid_email
from src.job_mapper import map_job_title
from src.scorer import calculate_quality_score


def run_pipeline(file_path):
    try:
        # Handle malformed CSVs with inconsistent columns
        df = pd.read_csv(file_path, on_bad_lines='warn')
    except Exception as e:
        print(f"Error reading CSV: {e}")
        return None, {"error": f"Invalid CSV: {str(e)}"}

    if df.empty:
        return None, {"error": "CSV file is empty"}

    issues = 0
    fixes = 0
    
    # Get column names for dynamic detection
    columns_lower = {col.lower(): col for col in df.columns}

    for idx, row in df.iterrows():
        # ========== 1. COMPANY NAME FIX ==========
        company_col = None
        for col in df.columns:
            if 'company' in col.lower() or 'name' in col.lower():
                company_col = col
                break
        
        if company_col:
            original_company = str(row.get(company_col, ""))
            if original_company and original_company.lower() != "nan":
                fixed_company, conf = suggest_company_fix(original_company)
                if fixed_company != original_company:
                    df.at[idx, company_col] = fixed_company
                    fixes += 1

        # ========== 2. DOMAIN FIX ==========
        domain_col = None
        for col in df.columns:
            if 'domain' in col.lower():
                domain_col = col
                break
        
        current_domain = ""
        if domain_col:
            current_domain = str(row.get(domain_col, ""))
            if current_domain and current_domain.lower() != "nan":
                fixed_domain, conf = suggest_domain_fix(current_domain)
                if conf > 0.7 and fixed_domain != current_domain:
                    df.at[idx, domain_col] = fixed_domain
                    fixes += 1
                current_domain = fixed_domain if conf > 0.7 else current_domain

        # ========== 3. EMAIL FIX ==========
        email_col = None
        for col in df.columns:
            if 'email' in col.lower():
                email_col = col
                break
        
        if email_col:
            original_email = str(row.get(email_col, ""))
            if not is_valid_email(original_email):
                issues += 1
                # Fix invalid email
                fixed_email, conf = fix_invalid_email(original_email, current_domain)
                if fixed_email != original_email:
                    df.at[idx, email_col] = fixed_email
                    fixes += 1

        # ========== 4. JOB TITLE STANDARDIZATION ==========
        job_col = None
        for col in df.columns:
            if 'job' in col.lower() or 'title' in col.lower():
                job_col = col
                break
        
        if job_col:
            original_title = str(row.get(job_col, ""))
            if original_title and original_title.lower() != "nan":
                standardized_title, conf = standardize_job_title(original_title)
                if standardized_title != original_title:
                    df.at[idx, job_col] = standardized_title
                    fixes += 1

        # ========== 5. ROLE FUNCTION MAPPING ==========
        if job_col:
            current_title = str(df.at[idx, job_col]) if job_col else ""
            role, _ = map_job_title(current_title)
            df.at[idx, "role_function"] = role

        # ========== 6. CHECK FOR MISSING VALUES ==========
        for col in df.columns:
            if is_missing(row.get(col)):
                issues += 1

    # Calculate quality score
    total_cells = len(df) * len(df.columns)
    quality_score = calculate_quality_score(total_cells, issues)
    
    return df, {
        "issues_found": issues,
        "fixes_applied": fixes,
        "quality_score": quality_score,
        "rows_processed": len(df),
        "columns": list(df.columns)
    }
