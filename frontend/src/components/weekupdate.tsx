import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import axios from 'axios';
import './weekupdate.css';

const WeekUpdateUploader = () => {
  const [parsedData, setParsedData] = useState<any[]>([]);
  const [selectedBatch, setSelectedBatch] = useState<number>(1);
  const [selectedWeek, setSelectedWeek] = useState('Week_1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isFileSelected, setIsFileSelected] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleWeekChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedWeek(e.target.value);
  };

  const handleBatchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedBatch(Number(e.target.value));
  };

  const cleanHeaders = (row: Record<string, any>) => {
    const cleaned: Record<string, any> = {};
    Object.keys(row).forEach(key => {
      cleaned[key.trim()] = row[key];
    });
    return cleaned;
  };

const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // ✅ Reset before new file parse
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

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonDataRaw: any[] = XLSX.utils.sheet_to_json(worksheet);

      if (!jsonDataRaw.length) {
        alert("No data found in the Excel file.");
        return;
      }

      const cleanedData = jsonDataRaw.map(row => {
        const cleaned: Record<string, any> = {};
        for (const key in row) {
          cleaned[key.trim()] = row[key];
        }
        return cleaned;
      }).filter(row => row['trainee_id'] || row['Trainee_ID']);

      const formattedData = cleanedData.map((row, index) => ({
        Trainee_ID: row['trainee_id'] || row['Trainee_ID'],
        Name:row['Name'],
        Week: selectedWeek,
        Data: {
          Curiosity: row['Curiosity'] || null,
          Resilience: row['Resilience'] || null,
          Initiative: row['Initiative'] || null,
          Accountability: row['Accountability'] || row['Accountablity'] || null,
          Punctuality: row['Punctuality'] || null,
          Discipline: row['Discipline'] || null,
          Analytical_Thinking: row['Analytical Thinking'] || null,
          Situational_Awareness: row['Situational Awareness'] || null,
          Effective_Communication: row['Effective Communication'] || null,
          Problem_Solving_Skills: row['Problem-Solving Skills'] || null,
          Comments: row['Week_Comments'] || null,
          Interviewer_name: row['Week_Interviewers'] || null
        }
      }));

      setParsedData([...formattedData]);
      if (!formattedData){
        alert('file choosen is not contain valid data');
      }else{
          setIsFileSelected(true);
      }

    } catch (error) {
      console.error("Error parsing Excel file:", error);
      alert("Failed to parse Excel file.");
    }
  };

  reader.readAsArrayBuffer(file);
};


  const handleSubmit = async () => {
    if (parsedData.length === 0) {
      setErrorMessage('the file does not match the required data');
      return;
    }

    setIsSubmitting(true);
    setIsSuccess(false);
    setErrorMessage('');

  try {
    // ✅ Step 1: Fetch only trainee IDs
    const response = await axios.get('http://localhost:5000/externship/trainee-ids');
    const existingIds: string[] = response.data;

    // ✅ Step 2: Check which IDs are missing
    const fileIds = parsedData.map(item => item.Trainee_ID);
    const missingIds = fileIds.filter(id => !existingIds.includes(id+''));

    if (missingIds.length > 0) {
      setErrorMessage(`Trainee(s) not found: ${missingIds.join(', ')}`);
      setIsSubmitting(false);
      return;
    }

    // ✅ Step 4: Submit the week update
    const res = await axios.put('http://localhost:5000/externship', parsedData);
      console.log("Submit success:", res.data);
      setIsSuccess(true);

      setTimeout(() => {
        setParsedData([]);
        setIsFileSelected(false);
        setIsSuccess(false); // ✅ Reset this too
      }, 200);
    } catch (err:any) {
      console.error("Submit error:", err);
      alert("Submission failed. Try again.");
      const backendMessage = err.response?.data?.message || 'Submission failed. Please try again.';
      setErrorMessage(backendMessage);
      setIsSuccess(false);
    } finally {
      setIsSubmitting(false);
    }
  };

    return (
      <div className="upload-container">
        {/* <h2>Add week data</h2> */}
        <label className="upload-label">Select Batch:</label><br />
        <select value={selectedBatch} onChange={handleBatchChange} className="batch-dropdown">
          <option value={1}>Batch 1</option>
          <option value={2}>Batch 2</option>
          <option value={3}>Batch 3</option>
          <option value={4}>Batch 4</option>
        </select>
        <br />
        <label className="upload-label">Select Week:</label><br />
        <select value={selectedWeek} onChange={handleWeekChange} className="week-dropdown">
          <option value="Week_1">Week 1</option>
          <option value="Week_2">Week 2</option>
          <option value="Week_3">Week 3</option>
          <option value="Week_4">Week 4</option>
        </select>
        <label className="upload-label">Upload Week Excel File:</label><br />
        <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />

        {parsedData.length > 0 && (
          <p className="success-message">
            <strong>{parsedData.length} rows will be added to {selectedWeek} data.</strong>
          </p>
        )}

        <div className="submit-area" style={{ marginTop: '1rem' }}>
          <button
            onClick={handleSubmit}
            className="submit-button"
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


export default WeekUpdateUploader;
