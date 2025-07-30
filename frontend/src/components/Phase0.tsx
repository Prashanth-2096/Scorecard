import React, { useState } from 'react';
import './Phase0.css';
import Overall from './overall';
import Week from './week';

const batches = ['Batch 1', 'Batch 2', 'Batch 3'];
const tabs = ['Overall', 'Week 1', 'Week 2', 'Week 3', 'Week 4'];

const Phase0: React.FC = () => {
  const [selectedBatch, setSelectedBatch] = useState('Batch 1');
  const [activeTab, setActiveTab] = useState('Overall');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overall':
        return <Overall batch={selectedBatch} />;
      case 'Week 1':
      case 'Week 2':
      case 'Week 3':
      case 'Week 4':
        return <Week batch={selectedBatch} week={activeTab} />;
      default:
        return <div>Invalid Tab</div>;
    }
  };

  return (
    <div className="phase0-wrapper">
      {/* Batch Selector */}
      <div className='Top-batch-bar'>
        <div className="batch-tabs">
          {batches.map((batch) => (
            <div
              key={batch}
              className={`batch-tab ${selectedBatch === batch ? 'active' : ''}`}
              onClick={() => setSelectedBatch(batch)}
            >
              {batch}
            </div>
          ))}
        </div>
        
        <div className='Date-update'>
          Last updated on {new Date().toLocaleDateString('en-GB')}
        </div>
      </div>

      {/* Week Tabs */}
      <div className="phase0-weektabs">
        {tabs.map((tab) => (
          <div
            key={tab}
            className={`phase0-weektab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>
      {/* Tab Content */}
      <div className="phase0-content">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Phase0;
