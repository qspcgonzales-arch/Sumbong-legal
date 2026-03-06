# Using Real Kaggle Data with Your Classifier

## Dataset Information

The dataset you're referring to contains real-world **Education in Danger Incident Data from 2020-2025**:
- **Source**: Kaggle (mohamedramadan2040/education-in-danger-incident-data-2020-to2025)
- **Coverage**: Global education incidents including violence, sexual assault, abductions, and other serious incidents
- **Period**: 2020-2025
- **Use Case**: Validate your classifier against real-world data from multiple countries and contexts

## How to Download and Use

### Step 1: Download from Kaggle
1. Visit: https://www.kaggle.com/datasets/mohamedramadan2040/education-in-danger-incident-data-2020-to2025
2. Click the **"Download"** button (you'll need a free Kaggle account)
3. Wait for the download to complete (typically a few seconds)
4. Extract the ZIP file

### Step 2: Prepare the Data
1. Create a folder named `kaggle_data` in your project root (same level as `src/`)
2. Copy the extracted CSV files into the `kaggle_data` folder
3. Your structure should look like:
   ```
   sumbong-legal/
   ├── src/
   ├── public/
   ├── kaggle_data/
   │   ├── incidents.csv (or similar filename)
   │   └── ... (other CSV files)
   ├── process_kaggle_data.py
   └── download_kaggle_dataset.py
   ```

### Step 3: Process the Data
Run the processor script to convert Kaggle data to JavaScript:
```bash
python process_kaggle_data.py
```

This will:
- Load all CSV files from the `kaggle_data` folder
- Extract relevant incident descriptions and categories
- Generate `src/data/kaggleScenarios.js` automatically
- Print statistics about the dataset

### Step 4: Use in Your App
Once processed, you can import the Kaggle scenarios in your React components:

```javascript
import { kaggleScenarios, getKaggleScenarioStatistics } from '../data/kaggleScenarios';

// Use in classifier testing
const results = classifier.batchClassify(kaggleScenarios);

// Get statistics
const stats = getKaggleScenarioStatistics();
console.log(stats);
```

## Why Real Data?

Your artificial test scenarios are excellent for controlled testing, but real Kaggle data provides:

✓ **Diversity**: Incidents from multiple countries and cultures  
✓ **Authenticity**: Real-world language patterns and descriptions  
✓ **Validation**: Test if classifier works with actual incident reports  
✓ **Edge Cases**: Real-world ambiguities and complexities  
✓ **Scale**: Hundreds/thousands of examples for comprehensive testing  

## Files Included

- **download_kaggle_dataset.py**: Automated download (requires API authentication)
- **process_kaggle_data.py**: Converts Kaggle CSV to JavaScript format
- **src/data/testScenarios.js**: Your artificial test scenarios (78 scenarios)
- **src/data/trainingData.js**: Your artificial training data (127 examples)

## Combining Artificial + Real Data

The recommended approach:

1. **Training**: Use your artificial `trainingData.js` with known good categories
2. **Validation**: Use your artificial `testScenarios.js` for unit testing
3. **Testing**: Use Kaggle data for real-world validation
4. **Results**: Compare classifier accuracy across all three datasets

## Data Privacy & Attribution

- These datasets are from Kaggle under the platform's terms of use
- When using real data, ensure compliance with data privacy regulations
- Always cite the original source in your documentation

## Troubleshooting

**"Could not authenticate with Kaggle API"**
- The automated download requires Kaggle API credentials
- Instead, use the manual method: Download from Kaggle website directly

**"No CSV files found in kaggle_data"**
- Ensure the folder is named exactly `kaggle_data`
- Check that CSV files are in that folder
- Verify the folder path is relative to where you run the script

**"KeyError when processing data"**
- The column names in your CSV might differ from expected
- Edit `process_kaggle_data.py` line with `extract_scenarios()` to match your CSV columns
- Check your CSV headers and update the `description_column` and `category_column` parameters

## Next Steps

1. Download the Kaggle dataset
2. Create the `kaggle_data` folder and add CSV files
3. Run `process_kaggle_data.py`
4. Import `kaggleScenarios` in your Reports component
5. Create a validation dashboard to test classifier accuracy against real data
