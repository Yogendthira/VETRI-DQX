import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import ollama

# ---------------- CONFIG ----------------
INPUT_FILE = r"D:\VETRI-DQX-main\Company_Issues(Company_Issues) (1).xlsx"
OUTPUT_FILE = r"D:\VETRI-DQX-main\Company_Issues_semantic_unified.xlsx"
COLUMN = "sub_industry"
SIMILARITY_THRESHOLD = 0.85
# ----------------------------------------

print("📥 Loading data...")
df = pd.read_excel(INPUT_FILE, dtype=str)

# Get unique sub_industries
values = df[COLUMN].dropna().unique().tolist()
print(f"Detected {len(values)} unique sub_industry entries.")

# ---------------- EMBEDDINGS ----------------
print("🧠 Generating embeddings using nomic-embed-text...")

embeddings = []
valid_values = []

for v in values:
    try:
        response = ollama.embeddings(
            model="nomic-embed-text",
            prompt=v
        )
        embeddings.append(response["embedding"])
        valid_values.append(v)
    except Exception as e:
        print("Embedding failed for:", v)

embeddings = np.array(embeddings)

print("✅ Embeddings shape:", embeddings.shape)

# ---------------- SIMILARITY ----------------
print("🔍 Computing semantic similarity...")
similarity_matrix = cosine_similarity(embeddings)

# ---------------- UNIFICATION ----------------
unified_map = {}
visited = set()

for i, base in enumerate(valid_values):
    if base in visited:
        continue

    unified_map[base] = base
    visited.add(base)

    for j in range(i + 1, len(valid_values)):
        if similarity_matrix[i][j] >= SIMILARITY_THRESHOLD:
            unified_map[valid_values[j]] = base
            visited.add(valid_values[j])

# ---------------- APPLY ----------------
df["sub_industry_unified"] = df[COLUMN].map(lambda x: unified_map.get(x, x))

# ---------------- OUTPUT ----------------
print("\n📊 SAMPLE MERGES:")
for k, v in list(unified_map.items())[:20]:
    if k != v:
        print(f"{k}  →  {v}")

df.to_excel(OUTPUT_FILE, index=False)
print(f"\n✅ Unified file saved to:\n{OUTPUT_FILE}")
