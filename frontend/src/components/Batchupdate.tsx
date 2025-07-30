import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import axios from 'axios';
import './Batchupdate.css';

const BatchUpdateUploader = () => {
  const [selectedBatch, setSelectedBatch] = useState<number>(1);
  const [parsedData, setParsedData] = useState<any[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFileSelected, setIsFileSelected] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');


  const handleBatchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBatch(Number(e.target.value));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setParsedData([]);
    setIsSuccess(false);
    setIsSubmitting(false);
    setIsFileSelected(false);
    setErrorMessage('');

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawJson: any[] = XLSX.utils.sheet_to_json(sheet);

        const cleaned = rawJson
          .map((row) => {
            const cleanedRow: Record<string, any> = {};
            for (const key in row) {
              cleanedRow[key.trim()] = row[key]; // trim header spaces
            }
            return cleanedRow;
          })
          .filter(row => row['Trainee_ID'] && row['Name']); // required fields

        const formatted = cleaned.map(row => ({
          Trainee_ID: row['Trainee_ID'],
          Name: row['Name'],
          Batch: selectedBatch,
          SQL_1: row['SQL Test 1'] || 0,
          SQL_2: row['SQL Test 2'] || 0,
          SQL_3: row['SQL Test 3'] || 0,
          Python_1: row['Python Test 1'] || 0,
          Python_2: row['Python Test 2'] || 0,
          Python_3: row['Python Test 3'] || 0,
          Week_1: row['Week_1'] || {},
          Week_2: row['Week_2'] || {},
          Week_3: row['Week_3'] || {},
          Week_4: row['Week_4'] || {}
        }));

        setParsedData(formatted);
        setIsFileSelected(true); // ✅ enable submit
      } catch (err) {
        alert('Failed to parse Excel file.');
        console.error(err);
        setIsFileSelected(false);
        
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const handleSubmit = async () => {
  if (!parsedData.length) {
    setErrorMessage('the file does not match the required data');
    return;
  }

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
    const res = await axios.post('http://localhost:5000/externship', parsedData);
    console.log(res.data);
    setIsSuccess(true);
    setIsSubmitting(false);
    setErrorMessage(''); // ✅ clear error
    setTimeout(() => {
        setParsedData([]);
        setIsFileSelected(false);
        setIsSuccess(false);
    }, 2000);
    } catch (err: any) {
    console.error(err);
    const backendMessage =
    err.response?.data?.message || err.message || 'Submission failed. Please try again.';
    setErrorMessage(backendMessage); // ✅ show backend message
    setIsSuccess(false);
    setIsSubmitting(false);
    }
  };

  return (
    <div className="upload-container">
      {/* <h2>Add Batch data</h2> */}
      <label className="upload-label">Select Batch:</label><br />
      <select value={selectedBatch} onChange={handleBatchChange} className="batch-dropdown">
        <option value={1}>Batch 1</option>
        <option value={2}>Batch 2</option>
        <option value={3}>Batch 3</option>
        <option value={4}>Batch 4</option>
      </select>
      <br />
      <label className="upload-label">Upload Excel File:</label><br />
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />

      {parsedData.length > 0 && (
        <p className="success-message">
          <strong>{parsedData.length} trainees will be added to Batch {selectedBatch}.</strong>
        </p>
      )}

      <div className="submit-area" style={{ marginTop: '1rem' }}>
        <button
          className="submit-button"
          onClick={handleSubmit}
          disabled={!isFileSelected || isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Data'}
        </button>

        {isSubmitting && <span className="loader"></span>}
        {!isSubmitting && isSuccess && (
          <span className="success-text">✔ Data added successfully</span>
        )}
        {!isSubmitting && errorMessage && (
            <span className="error-text">❌ {errorMessage}</span>
        )}
      </div>
    </div>
  );
};

export default BatchUpdateUploader;
