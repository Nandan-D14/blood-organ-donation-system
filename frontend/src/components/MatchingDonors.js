import React, { useState, useEffect } from 'react';
import { getPatients, getMatchingDonors } from '../api';

function MatchingDonors() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [matchingDonors, setMatchingDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await getPatients();
      setPatients(response.data);
    } catch (error) {
      alert('Error fetching patients: ' + error.message);
    }
  };

  const handleFindMatches = async () => {
    if (!selectedPatient) {
      alert('Please select a patient');
      return;
    }

    setLoading(true);
    try {
      const response = await getMatchingDonors(selectedPatient);
      setMatchingDonors(response.data);
      if (response.data.length === 0) {
        alert('No matching donors found for this patient');
      }
    } catch (error) {
      alert('Error finding matching donors: ' + error.response?.data?.detail || error.message);
      setMatchingDonors([]);
    } finally {
      setLoading(false);
    }
  };

  const selectedPatientData = patients.find(p => p.patient_id === parseInt(selectedPatient));

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Find Matching Donors</h2>
      
      <div className="mb-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Select Patient</h3>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient</label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select a patient</option>
              {patients.map(patient => (
                <option key={patient.patient_id} value={patient.patient_id}>
                  ID: {patient.patient_id} - {patient.blood_group} - Age: {patient.age} - {patient.contact}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleFindMatches}
            disabled={loading}
            className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition duration-200 disabled:bg-gray-400"
          >
            {loading ? 'Searching...' : 'Find Matches'}
          </button>
        </div>

        {selectedPatientData && (
          <div className="mt-4 p-4 bg-blue-50 rounded-md">
            <h4 className="font-semibold text-blue-900 mb-2">Selected Patient Details:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
              <div>
                <span className="font-medium">ID:</span> {selectedPatientData.patient_id}
              </div>
              <div>
                <span className="font-medium">Blood Group:</span>{' '}
                <span className="bg-blue-200 px-2 py-1 rounded">{selectedPatientData.blood_group}</span>
              </div>
              <div>
                <span className="font-medium">Age:</span> {selectedPatientData.age}
              </div>
              <div>
                <span className="font-medium">Gender:</span> {selectedPatientData.gender}
              </div>
            </div>
          </div>
        )}
      </div>

      {matchingDonors.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Matching Donors ({matchingDonors.length} found)
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 border-b text-left">Donor ID</th>
                  <th className="px-4 py-2 border-b text-left">Age</th>
                  <th className="px-4 py-2 border-b text-left">Gender</th>
                  <th className="px-4 py-2 border-b text-left">Blood Group</th>
                  <th className="px-4 py-2 border-b text-left">Contact</th>
                  <th className="px-4 py-2 border-b text-left">Address</th>
                  <th className="px-4 py-2 border-b text-left">Disease</th>
                </tr>
              </thead>
              <tbody>
                {matchingDonors.map((donor) => (
                  <tr key={donor.donor_id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b font-medium">{donor.donor_id}</td>
                    <td className="px-4 py-2 border-b">{donor.age || 'N/A'}</td>
                    <td className="px-4 py-2 border-b">{donor.gender || 'N/A'}</td>
                    <td className="px-4 py-2 border-b">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
                        {donor.blood_group}
                      </span>
                    </td>
                    <td className="px-4 py-2 border-b">{donor.contact || 'N/A'}</td>
                    <td className="px-4 py-2 border-b">{donor.address || 'N/A'}</td>
                    <td className="px-4 py-2 border-b">
                      {donor.disease ? (
                        <span className="text-red-600">{donor.disease}</span>
                      ) : (
                        <span className="text-green-600">None</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default MatchingDonors;
