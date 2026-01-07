import pandas as pd
import phonenumbers
from phonenumbers import NumberParseException

INPUT_FILE = r"D:\VETRI-DQX-main\Company_Issues(Company_Issues) (1).xlsx"
PHONE_COLUMN = "phone"
REGION = "GB"


def validate_phone(phone):
    if pd.isna(phone) or str(phone).strip() == "":
        return "", "MISSING"

    phone_str = str(phone).strip()

    if phone_str.endswith(".0"):
        phone_str = phone_str[:-2]

    digits = "".join(ch for ch in phone_str if ch.isdigit())

    if len(digits) == 10:
        digits = "0" + digits

    try:
        parsed = phonenumbers.parse(digits, REGION)

        if phonenumbers.is_valid_number(parsed):
            return (
                phonenumbers.format_number(
                    parsed, phonenumbers.PhoneNumberFormat.E164
                ),
                "VALID",
            )
        else:
            return digits, "INVALID"

    except NumberParseException:
        return digits, "INVALID"


def main():
    df = pd.read_excel(INPUT_FILE, dtype=str)

    results = df[PHONE_COLUMN].apply(validate_phone)
    df["phone_clean"] = results.apply(lambda x: x[0])
    df["phone_status"] = results.apply(lambda x: x[1])

    # ---- SUMMARY ----
    print("\n📊 PHONE VALIDATION SUMMARY")
    print(df["phone_status"].value_counts())

    # ---- SHOW INVALID ROWS ----
    invalid_df = df[df["phone_status"] == "INVALID"]

    if invalid_df.empty:
        print("\n🎉 No INVALID phone numbers found!")
    else:
        print(f"\n❌ INVALID PHONE NUMBERS ({len(invalid_df)})\n")
        for idx, row in invalid_df.iterrows():
            print(
                f"Row {idx + 2}: "
                f"Original = {row[PHONE_COLUMN]} | "
                f"Cleaned = {row['phone_clean']}"
            )


if __name__ == "__main__":
    main()
