import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Routine.css"; 
import Loader from "../components/Loader";

export default function GymRoutine() {
  const [routine, setRoutine] = useState([]);
  const [formData, setFormData] = useState({ day: "", workout: "" });
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Loader State

  // ✅ Fetch Data from API with Loader
  const token = localStorage.getItem("fittrack-app-token");
  const config = { headers: { Authorization: `Bearer ${token}` } };
  
  // Fetch Data
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8080/routine`, config);
      console.log(response);
      setRoutine(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    try {
      
      setLoading(true);
      const response = await axios.post(`http://localhost:8080/routine`, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("fittrack-app-token")}` },
      });
  
      setRoutine((prevRoutine) => [...prevRoutine, response.data]); // Add new routine
      setFormData({ day: "", workout: "" });
      setShowModal(false);
      toast.success("Routine Added Successfully!");
    } catch (error) {
      console.error("Error adding routine:", error);
      toast.error("Failed to add routine");
    } finally {
      setLoading(false);
    }
  };
  

  // ✅ Handle Delete Routine
  const handleDelete = async (id) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("fittrack-app-token"); // Get token from localStorage
      const config = { headers: { Authorization: `Bearer ${token}` } };
  
      // Send DELETE request with Authorization header
      const response = await axios.delete(`http://localhost:8080/routine/${id}`, config);
      
      if (response.status === 200) {
        setRoutine((prevRoutine) => prevRoutine.filter((item) => item._id !== id));
        toast.success("Routine Deleted Successfully!");
      } else {
        toast.error("Failed to delete routine");
      }
    } catch (error) {
      console.error("Error deleting routine:", error);
      toast.error("Failed to delete routine");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="routine-container">
      <ToastContainer />

      <div className="header">
        <h1 className="title">Gym Routine</h1>
        <button className="add-button" onClick={() => setShowModal(true)}>Add Routine</button>
      </div>

      {/* ✅ Modal for Adding Routine */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={() => setShowModal(false)}>&times;</span>
            <h2>Add Routine</h2>
            <form onSubmit={handleSubmit}>
              <label>Day</label>
              <select name="day" value={formData.day} onChange={handleChange} required>
                <option value="">Select a Day</option>
                {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>

              <label>Workout</label>
              <input
                type="text"
                name="workout"
                placeholder="Enter workout"
                value={formData.workout}
                onChange={handleChange}
                required
              />
              <button type="submit">Add Routine</button>
            </form>
          </div>
        </div>
      )}

      {/* ✅ Loader */}
      {loading && <Loader/>}

      {/* ✅ Table */}
      <div className="table-container">
        <table className="routine-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Workout</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {routine.length === 0 ? (
              <tr><td colSpan="3">No routines available</td></tr>
            ) : (
              routine.map((item) => (
                <tr key={item._id}>
                  <td>{item.day}</td>
                  <td>{item.workout}</td>
                  <td>
                    <button className="delete-button" onClick={() => handleDelete(item._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
