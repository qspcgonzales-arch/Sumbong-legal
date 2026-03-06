#!/usr/bin/env python3
"""
Kaggle Dataset Processor for Education in Danger Incidents
This script processes real-world incident data from Kaggle

Dataset: mohamedramadan2040/education-in-danger-incident-data-2020-to2025
Download manually from: https://www.kaggle.com/datasets/mohamedramadan2040/education-in-danger-incident-data-2020-to2025

Steps to download:
1. Go to https://www.kaggle.com/datasets/mohamedramadan2040/education-in-danger-incident-data-2020-to2025
2. Click "Download" button (requires Kaggle account)
3. Extract the CSV files to a 'kaggle_data' folder
4. Run this script to process the data
"""

import os
import pandas as pd
import json
from datetime import datetime

class KaggleDataProcessor:
    def __init__(self, data_folder='kaggle_data'):
        self.data_folder = data_folder
        self.data = None
        self.processed_scenarios = []
    
    def load_data(self):
        """Load CSV files from the data folder"""
        csv_files = [f for f in os.listdir(self.data_folder) if f.endswith('.csv')]
        
        if not csv_files:
            print(f"No CSV files found in {self.data_folder}")
            return False
        
        print(f"Found {len(csv_files)} CSV file(s)")
        
        # Load the main dataset
        for csv_file in csv_files:
            filepath = os.path.join(self.data_folder, csv_file)
            print(f"\nLoading {csv_file}...")
            df = pd.read_csv(filepath)
            print(f"  Shape: {df.shape[0]} rows × {df.shape[1]} columns")
            print(f"  Columns: {', '.join(df.columns.tolist())}")
            self.data = df
            break
        
        return True
    
    def extract_scenarios(self, description_column='description', category_column='category'):
        """Extract scenarios from the dataset"""
        if self.data is None:
            print("No data loaded. Call load_data() first.")
            return []
        
        scenarios = []
        
        for idx, row in self.data.iterrows():
            try:
                scenario = {
                    'id': f"KAGGLE-{idx+1:04d}",
                    'description': str(row.get(description_column, 'N/A')),
                    'category': str(row.get(category_column, 'UNKNOWN')),
                    'source': 'Kaggle - Education in Danger Dataset',
                    'year': row.get('year', 'Unknown'),
                    'country': row.get('country', 'Unknown'),
                    'raw_data': row.to_dict()
                }
                scenarios.append(scenario)
            except Exception as e:
                print(f"Error processing row {idx}: {e}")
                continue
        
        self.processed_scenarios = scenarios
        return scenarios
    
    def export_to_javascript(self, output_file='src/data/kaggleScenarios.js'):
        """Export processed scenarios to JavaScript file"""
        js_code = f"""/**
 * Real-World Incident Scenarios from Kaggle Dataset
 * Source: mohamedramadan2040/education-in-danger-incident-data-2020-to2025
 * 
 * This data contains actual education incidents from 2020-2025
 * Use these for classifier validation and testing
 */

export const kaggleScenarios = {json.dumps(self.processed_scenarios, indent=2)};

export const getKaggleScenariosByCategory = (category) => {{
  return kaggleScenarios.filter(s => s.category === category);
}};

export const getKaggleScenarioStatistics = () => {{
  const stats = {{
    total: kaggleScenarios.length,
    byCategory: {{}},
    byCountry: {{}},
    byYear: {{}}
  }};
  
  kaggleScenarios.forEach(scenario => {{
    stats.byCategory[scenario.category] = (stats.byCategory[scenario.category] || 0) + 1;
    stats.byCountry[scenario.country] = (stats.byCountry[scenario.country] || 0) + 1;
    stats.byYear[scenario.year] = (stats.byYear[scenario.year] || 0) + 1;
  }});
  
  return stats;
}};

export default kaggleScenarios;
"""
        
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(js_code)
        
        print(f"✓ Exported {len(self.processed_scenarios)} scenarios to {output_file}")
        return output_file
    
    def print_statistics(self):
        """Print statistics about the data"""
        if not self.processed_scenarios:
            print("No scenarios processed yet.")
            return
        
        print("\n" + "="*60)
        print("KAGGLE DATASET STATISTICS")
        print("="*60)
        print(f"Total Scenarios: {len(self.processed_scenarios)}")
        
        # Categories
        categories = {}
        for s in self.processed_scenarios:
            cat = s.get('category', 'UNKNOWN')
            categories[cat] = categories.get(cat, 0) + 1
        
        print(f"\nBy Category:")
        for cat, count in sorted(categories.items(), key=lambda x: x[1], reverse=True):
            print(f"  - {cat}: {count}")
        
        # Countries
        countries = {}
        for s in self.processed_scenarios:
            country = s.get('country', 'Unknown')
            countries[country] = countries.get(country, 0) + 1
        
        print(f"\nBy Country:")
        for country, count in sorted(countries.items(), key=lambda x: x[1], reverse=True)[:10]:
            print(f"  - {country}: {count}")
        
        # Years
        years = {}
        for s in self.processed_scenarios:
            year = s.get('year', 'Unknown')
            years[year] = years.get(year, 0) + 1
        
        print(f"\nBy Year:")
        for year, count in sorted(years.items()):
            print(f"  - {year}: {count}")
        
        print("="*60)

# Main execution
if __name__ == "__main__":
    processor = KaggleDataProcessor('kaggle_data')
    
    print("Kaggle Dataset Processor")
    print("-" * 60)
    print("This script processes real-world incident data from Kaggle")
    print("Dataset: Education in Danger Incidents (2020-2025)")
    print("-" * 60)
    
    # Try to load data
    if processor.load_data():
        print("\n✓ Data loaded successfully!")
        
        # Extract scenarios
        scenarios = processor.extract_scenarios()
        print(f"\n✓ Extracted {len(scenarios)} scenarios")
        
        # Print statistics
        processor.print_statistics()
        
        # Export to JavaScript
        processor.export_to_javascript()
        
        print("\n✓ All done! You can now use the Kaggle scenarios in your app.")
    else:
        print("\n✗ Could not load data. Please follow these steps:")
        print("\n1. Go to: https://www.kaggle.com/datasets/mohamedramadan2040/education-in-danger-incident-data-2020-to2025")
        print("2. Click the 'Download' button (you need a Kaggle account)")
        print("3. Extract the CSV files to a 'kaggle_data' folder in this directory")
        print("4. Run this script again")
