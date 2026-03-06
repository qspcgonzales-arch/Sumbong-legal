#!/usr/bin/env python3
"""
Download Education in Danger Incident Dataset from Kaggle
Dataset: mohamedramadan2040/education-in-danger-incident-data-2020-to2025
"""

import kagglehub
import os
import json

# Download latest version
print("Downloading Education in Danger Incident Dataset from Kaggle...")
path = kagglehub.dataset_download("mohamedramadan2040/education-in-danger-incident-data-2020-to2025")

print(f"\n✓ Dataset downloaded successfully!")
print(f"Path to dataset files: {path}")

# List files in the dataset
print(f"\nFiles in dataset:")
if os.path.exists(path):
    for filename in os.listdir(path):
        filepath = os.path.join(path, filename)
        if os.path.isfile(filepath):
            filesize = os.path.getsize(filepath) / 1024  # Convert to KB
            print(f"  - {filename} ({filesize:.2f} KB)")
        else:
            print(f"  - {filename}/ (directory)")
else:
    print(f"  Path does not exist: {path}")
