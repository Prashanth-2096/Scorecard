import React, { useEffect, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ColGroupDef, themeQuartz } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import './overall.css';
import chart from "../assets/capability_intent_chart.png"

ModuleRegistry.registerModules([AllCommunityModule]);
interface OverallProps {
  batch: string;
}

interface ProfileRow {
  Trainee_ID: string;
  Name: string;
  Week_1?: string;
  Week_2?: string;
  Week_3?: string;
  Week_4?: string;
}

const customIcons = {
  filter: `<i class="fa fa-search" style="font-size: 14px;"></i>`
};


const intentKeys = ['Curiosity', 'Resilience', 'Initiative', 'Accountability', 'Punctuality', 'Discipline'];
const capabilityKeys = ['Analytical_Thinking', 'Situational_Awareness', 'Effective_Communication', 'Problem_Solving_Skills'];

const Overall: React.FC<OverallProps> = ({ batch }) => {
  const [rowData, setRowData] = useState<ProfileRow[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('http://localhost:5000/externship');
        const data = await res.json();

        const batchNum = parseInt(batch.replace('Batch ', ''));
        const filtered = data
          .filter((trainee: any) => trainee.Batch === batchNum)
          .map((trainee: any) => {
            const traineeID = trainee.Trainee_ID;
            const name = trainee.Name;

            const weekProfiles: Partial<ProfileRow> = {
              Week_1: trainee.Week_1 ? calculateProfile(trainee.Week_1) : '',
              Week_2: trainee.Week_2 ? calculateProfile(trainee.Week_2) : '',
              Week_3: trainee.Week_3 ? calculateProfile(trainee.Week_3) : '',
              Week_4: trainee.Week_4 ? calculateProfile(trainee.Week_4) : ''
            };

            return {
              Trainee_ID: traineeID,
              Name: name,
              ...weekProfiles
            };
          });

        setRowData(filtered);
      } catch (error) {
        console.error('Failed to fetch and process data:', error);
      }
    };

    fetchData();
  }, [batch]);

  const profileCellStyle = (params: any) => {
    const value = params.value;

    if (!value) return null;

    switch (value) {
      case 'Champion':
        return { backgroundColor: '#dbe9f9', color: '#4a90e2', fontWeight: 'bold' };
      case 'Enthusiast':
        return { backgroundColor: '#ffedcc', color: '#ffa500', fontWeight: 'bold' };
      case 'Resistor':
      case 'Vulnerable':
        return { backgroundColor: '#e8dad0', color: '#8b4513', fontWeight: 'bold' };
      default:
        return null;
    }
  };

  const calculateProfile = (weekData: any): string => {
    if (!weekData) return '-';

    const allMetrics = [...intentKeys, ...capabilityKeys];
    const allNull = allMetrics.every(key => weekData[key] === null || weekData[key] === undefined);

    if (allNull) return '-';

    const intentMet = intentKeys.filter(key => weekData[key] === 'Met').length;
    const capabilityMet = capabilityKeys.filter(key => weekData[key] === 'Met').length;

    const intentScore = (intentMet / 6) * 100;
    const capabilityScore = (capabilityMet / 4) * 100;

    if (intentScore > 59 && capabilityScore > 59) return 'Champion';
    if (intentScore > 59 && capabilityScore <= 59) return 'Enthusiast';
    if (intentScore <= 59 && capabilityScore > 59) return 'Resistor';
    return 'Vulnerable';
  };


  const columnDefs: (ColDef | ColGroupDef)[] = [
    {
      headerName: 'Trainee ID',
      field: 'Trainee_ID',
      pinned: 'left',
      sortable: true,
      filter: true,
      minWidth:150,
      maxWidth: 200
    },
    {
      headerName: 'Name',
      field: 'Name',
      pinned: 'left',
      sortable: true,
      filter: true,
      minWidth:150,
      maxWidth: 200
    },
    { headerName: 'Week 1', field: 'Week_1', flex:1, sortable:false, cellStyle:profileCellStyle},
    { headerName: 'Week 2', field: 'Week_2', flex:1, sortable:false, cellStyle:profileCellStyle},
    { headerName: 'Week 3', field: 'Week_3', flex:1, sortable:false, cellStyle:profileCellStyle},
    { headerName: 'Week 4', field: 'Week_4', flex:1, sortable:false, cellStyle:profileCellStyle},
  ];

  return (
    <div className="overall-wrapper">
      {rowData.length > 0 && (
      <div className="chart">
        {/* Table-style legend can go here */}
        <img src={chart} alt="Capability and Intent chart" />
      </div>
      )}
      {rowData.length === 0 ? (
        <p className="tbu">To be updated</p>
      ) : (
        <div className="ag-theme-quartz ag-grid-container">
          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            rowHeight={50}
            icons={customIcons}
            theme={themeQuartz}
            defaultColDef={{
            wrapHeaderText: true,
            autoHeaderHeight: true,
            resizable: true,
            cellClass: 'custom-cell',
            headerClass: 'custom-header',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default Overall;
