import React, { useState, useEffect } from 'react';
import { createDonation, getDonors, getPatients, getBlood, getOrgans, createBlood, createOrgan, getBloodBanks, getOrganBanks } from '../api';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function Donations() {
  const [donationType, setDonationType] = useState('blood');
  const [donors, setDonors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [bloodRecords, setBloodRecords] = useState([]);
  const [organRecords, setOrganRecords] = useState([]);
  const [bloodBanks, setBloodBanks] = useState([]);
  const [organBanks, setOrganBanks] = useState([]);
  
  const [bloodFormData, setBloodFormData] = useState({
    blood_group: '',
    quantity: '',
    collected_date: '',
    stored_in_bank_id: ''
  });

  const [organFormData, setOrganFormData] = useState({
    organ_type: '',
    condition_descr: '',
    availability_status: 'Available',
    stored_in_bank_id: ''
  });

  const [donationFormData, setDonationFormData] = useState({
    donor_id: '',
    patient_id: '',
    blood_id: '',
    organ_id: '',
    address: '',
    blood_bank_id: '',
    organ_bank_id: '',
    notes: ''
  });

  useEffect(() => {
    fetchDonors();
    fetchPatients();
    fetchBlood();
    fetchOrgans();
    fetchBloodBanks();
    fetchOrganBanks();
  }, []);

  const fetchDonors = async () => {
    try {
      const response = await getDonors();
      setDonors(response.data);
    } catch (error) {
      console.error('Error fetching donors:', error);
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await getPatients();
      setPatients(response.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const fetchBlood = async () => {
    try {
      const response = await getBlood();
      setBloodRecords(response.data);
    } catch (error) {
      console.error('Error fetching blood:', error);
    }
  };

  const fetchOrgans = async () => {
    try {
      const response = await getOrgans();
      setOrganRecords(response.data);
    } catch (error) {
      console.error('Error fetching organs:', error);
    }
  };

  const fetchBloodBanks = async () => {
    try {
      const response = await getBloodBanks();
      setBloodBanks(response.data);
    } catch (error) {
      console.error('Error fetching blood banks:', error);
    }
  };

  const fetchOrganBanks = async () => {
    try {
      const response = await getOrganBanks();
      setOrganBanks(response.data);
    } catch (error) {
      console.error('Error fetching organ banks:', error);
    }
  };

  const handleCreateBlood = async (e) => {
    e.preventDefault();
    try {
      await createBlood({
        ...bloodFormData,
        quantity: parseInt(bloodFormData.quantity),
        stored_in_bank_id: bloodFormData.stored_in_bank_id ? parseInt(bloodFormData.stored_in_bank_id) : null
      });
      alert('Blood record created successfully!');
      setBloodFormData({
        blood_group: '',
        quantity: '',
        collected_date: '',
        stored_in_bank_id: ''
      });
      fetchBlood();
    } catch (error) {
      alert('Error creating blood record: ' + error.response?.data?.detail || error.message);
    }
  };

  const handleCreateOrgan = async (e) => {
    e.preventDefault();
    try {
      await createOrgan({
        ...organFormData,
        stored_in_bank_id: organFormData.stored_in_bank_id ? parseInt(organFormData.stored_in_bank_id) : null
      });
      alert('Organ record created successfully!');
      setOrganFormData({
        organ_type: '',
        condition_descr: '',
        availability_status: 'Available',
        stored_in_bank_id: ''
      });
      fetchOrgans();
    } catch (error) {
      alert('Error creating organ record: ' + error.response?.data?.detail || error.message);
    }
  };

  const handleSubmitDonation = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        donor_id: parseInt(donationFormData.donor_id),
        patient_id: donationFormData.patient_id ? parseInt(donationFormData.patient_id) : null,
        donation_type: donationType,
        address: donationFormData.address,
        notes: donationFormData.notes
      };

      if (donationType === 'blood') {
        payload.blood_id = parseInt(donationFormData.blood_id);
        payload.blood_bank_id = donationFormData.blood_bank_id ? parseInt(donationFormData.blood_bank_id) : null;
      } else {
        payload.organ_id = parseInt(donationFormData.organ_id);
        payload.organ_bank_id = donationFormData.organ_bank_id ? parseInt(donationFormData.organ_bank_id) : null;
      }

      await createDonation(payload);
      alert('Donation recorded successfully!');
      setDonationFormData({
        donor_id: '',
        patient_id: '',
        blood_id: '',
        organ_id: '',
        address: '',
        blood_bank_id: '',
        organ_bank_id: '',
        notes: ''
      });
    } catch (error) {
      alert('Error recording donation: ' + error.response?.data?.detail || error.message);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Donations Management</h2>

      <div className="mb-6">
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setDonationType('blood')}
            className={`px-4 py-2 rounded-md ${
              donationType === 'blood'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Blood Donation
          </button>
          <button
            onClick={() => setDonationType('organ')}
            className={`px-4 py-2 rounded-md ${
              donationType === 'organ'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Organ Donation
          </button>
        </div>
      </div>

      {donationType === 'blood' && (
        <div className="mb-8 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Create Blood Record</h3>
          <form onSubmit={handleCreateBlood} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group *</label>
              <select
                required
                value={bloodFormData.blood_group}
                onChange={(e) => setBloodFormData({...bloodFormData, blood_group: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Select Blood Group</option>
                {BLOOD_GROUPS.map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (ml) *</label>
              <input
                required
                type="number"
                value={bloodFormData.quantity}
                onChange={(e) => setBloodFormData({...bloodFormData, quantity: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Collected Date *</label>
              <input
                required
                type="datetime-local"
                value={bloodFormData.collected_date}
                onChange={(e) => setBloodFormData({...bloodFormData, collected_date: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Bank</label>
              <select
                value={bloodFormData.stored_in_bank_id}
                onChange={(e) => setBloodFormData({...bloodFormData, stored_in_bank_id: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Select Blood Bank</option>
                {bloodBanks.map(bank => (
                  <option key={bank.blood_bank_id} value={bank.blood_bank_id}>
                    {bank.name} - {bank.location}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition duration-200"
              >
                Create Blood Record
              </button>
            </div>
          </form>
        </div>
      )}

      {donationType === 'organ' && (
        <div className="mb-8 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Create Organ Record</h3>
          <form onSubmit={handleCreateOrgan} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Organ Type *</label>
              <input
                required
                type="text"
                value={organFormData.organ_type}
                onChange={(e) => setOrganFormData({...organFormData, organ_type: e.target.value})}
                placeholder="e.g., Kidney, Liver, Heart"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Availability Status</label>
              <select
                value={organFormData.availability_status}
                onChange={(e) => setOrganFormData({...organFormData, availability_status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="Available">Available</option>
                <option value="Allocated">Allocated</option>
                <option value="Used">Used</option>
                <option value="Discarded">Discarded</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Organ Bank</label>
              <select
                value={organFormData.stored_in_bank_id}
                onChange={(e) => setOrganFormData({...organFormData, stored_in_bank_id: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Select Organ Bank</option>
                {organBanks.map(bank => (
                  <option key={bank.organ_bank_id} value={bank.organ_bank_id}>
                    {bank.name} - {bank.location}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Condition Description</label>
              <textarea
                value={organFormData.condition_descr}
                onChange={(e) => setOrganFormData({...organFormData, condition_descr: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                rows="3"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition duration-200"
              >
                Create Organ Record
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Record Donation</h3>
        <form onSubmit={handleSubmitDonation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Donor *</label>
            <select
              required
              value={donationFormData.donor_id}
              onChange={(e) => setDonationFormData({...donationFormData, donor_id: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select Donor</option>
              {donors.map(donor => (
                <option key={donor.donor_id} value={donor.donor_id}>
                  ID: {donor.donor_id} - {donor.blood_group} - {donor.contact}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Patient (Optional)</label>
            <select
              value={donationFormData.patient_id}
              onChange={(e) => setDonationFormData({...donationFormData, patient_id: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select Patient</option>
              {patients.map(patient => (
                <option key={patient.patient_id} value={patient.patient_id}>
                  ID: {patient.patient_id} - {patient.blood_group} - {patient.contact}
                </option>
              ))}
            </select>
          </div>

          {donationType === 'blood' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Record *</label>
                <select
                  required
                  value={donationFormData.blood_id}
                  onChange={(e) => setDonationFormData({...donationFormData, blood_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Blood Record</option>
                  {bloodRecords.map(blood => (
                    <option key={blood.blood_id} value={blood.blood_id}>
                      ID: {blood.blood_id} - {blood.blood_group} - {blood.quantity}ml
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Bank</label>
                <select
                  value={donationFormData.blood_bank_id}
                  onChange={(e) => setDonationFormData({...donationFormData, blood_bank_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Blood Bank</option>
                  {bloodBanks.map(bank => (
                    <option key={bank.blood_bank_id} value={bank.blood_bank_id}>
                      {bank.name} - {bank.location}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {donationType === 'organ' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Organ Record *</label>
                <select
                  required
                  value={donationFormData.organ_id}
                  onChange={(e) => setDonationFormData({...donationFormData, organ_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Organ Record</option>
                  {organRecords.map(organ => (
                    <option key={organ.organ_id} value={organ.organ_id}>
                      ID: {organ.organ_id} - {organ.organ_type} - {organ.availability_status}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Organ Bank</label>
                <select
                  value={donationFormData.organ_bank_id}
                  onChange={(e) => setDonationFormData({...donationFormData, organ_bank_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="">Select Organ Bank</option>
                  {organBanks.map(bank => (
                    <option key={bank.organ_bank_id} value={bank.organ_bank_id}>
                      {bank.name} - {bank.location}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              value={donationFormData.address}
              onChange={(e) => setDonationFormData({...donationFormData, address: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={donationFormData.notes}
              onChange={(e) => setDonationFormData({...donationFormData, notes: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              rows="3"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition duration-200"
            >
              Record Donation
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Donations;
