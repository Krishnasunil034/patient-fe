import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import { Table } from "react-bootstrap";
import Swal from "sweetalert2";
import {
  addPatientApi,
  deletePatientApi,
  editPatientApi,
  getAllPatientApi,
} from "../sevices/allAPI";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

const Home = () => {
  const [patientData, setPatientData] = useState({
    fullname: "",
    patientid: "",
    phn: "",
    payment: "",
    doctor: "",
  });

  console.log(patientData)
  const [getData, setGetData] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getPatientData();
  }, []);

  const getPatientData = async () => {
    try {
      const apiResponse = await getAllPatientApi();
      console.log(apiResponse)
      if (apiResponse.status === 200) {
        setGetData(apiResponse.data);
      } else {
        Swal.fire({
          title: "oops",
          text: "oerror occured while getting data",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "oops!",
        text: "something went wrong",
        icon: "error",
      });
    }
  };

  const addClick = async () => {
    try {
      const apiResponse = await addPatientApi(patientData);
      console.log(apiResponse)
      if (apiResponse.status === 201) {
        Swal.fire({
          title: "Good Job",
          text: " successfully added",
          icon: "success",
        });
        console.log(addClick)

        getPatientData();
        setPatientData({
          fullname: "",
          patientid: "",
          phn: "",
          payment: "",
          doctor: "",
        });
      } else {
       Swal.fire({
          title: "oops!",
          text: "oops! something went wrong while adding",
          icon: "error",
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
          title: "oops!",
          text: "oops! something went wrong while adding",
          icon: "error",
        });
    }
  };

  const onDeleteClick = async (id) => {
    try {
      const apiResponse = await deletePatientApi(id);
      if (apiResponse.status === 200) {
        Swal.fire({
          title: "Good job",
          text: "successfully deleted",
          icon: "success",
        });
        getPatientData();
      } else {
        alert("Error deleting data");
      }
    } catch (error) {
      console.log(error);
 Swal.fire({
          title: "oops!",
          text: "oops! something went wrong while deleting",
          icon: "error",
        });
    }
  };

  const editFn = async () => {
  try {
    let reqBody = {
      fullname: patientData.fullname,
      patientid: patientData.patientid,
      phn: patientData.phn,
      payment: patientData.payment,
      doctor: patientData.doctor,
    };

    let apiResponse = await editPatientApi(editId, reqBody);

    if (apiResponse.status === 200) {
     Swal.fire({
          title: "Good Job",
          text: "successfully edited",
          icon: "success",
        });
      getPatientData();
      setIsEdit(false);
      setEditId(null);
      setPatientData({
        fullname: "",
        patientid: "",
        phn: "",
        payment: "",
        doctor: "",
      });
    } else {
      alert("Something went wrong");
    }
  } catch (error) {
    console.log(error);
    Swal.fire({
          title: "oops!",
          text: "oops! something went wrong while editing",
          icon: "error",
        });
  }
};

const editClick = (editData) => {
  setPatientData({
    fullname: editData.fullname,
    patientid: editData.patientid,
    phn: editData.phn,
    payment: editData.payment,
    doctor: editData.doctor,
  });
  setEditId(editData.id);
  setIsEdit(true);
};


  return (
    <>
      <Box
        className="d-flex gap-3  flex-column align-items-center "
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
      >
        <h1 className=" text-center m-3">Patient Details</h1>
        <TextField
          id="filled-basic"
        
          variant="filled"
          onChange={(e) =>
            setPatientData({ ...patientData, fullname: e.target.value })
          }
          value={patientData.fullname}
          placeholder="Enter full name"
        />

        <TextField
          id="filled-basic"
        
          variant="filled"
          onChange={(e) =>
            setPatientData({ ...patientData, patientid: e.target.value })
          }
          value={patientData.patientid}
          placeholder="Enter patient id"
        />

        <TextField
          id="filled-basic"
      
          variant="filled"
          onChange={(e) =>
            setPatientData({ ...patientData, phn: e.target.value })
          }
          value={patientData.phn}
          placeholder="Enter phone number"
        />

        <TextField
          id="filled-basic"
         
          variant="filled"
          onChange={(e) =>
            setPatientData({ ...patientData, payment: e.target.value })
          }
          value={patientData.payment}
          placeholder="Enter payment"
        />

        <TextField
          id="filled-basic"
         
          variant="filled"
          onChange={(e) =>
            setPatientData({ ...patientData, doctor: e.target.value })
          }
          value={patientData.doctor}
          placeholder="Enter doctor"
        />

        {isEdit ? (
          <button onClick={editFn} className="btn btn-primary">
            Edit Details
          </button>
        ) : (
          <button onClick={addClick} size="lg" className="btn btn-primary">
            Submit
          </button>
        )}
      </Box>

      <Typography variant="h4" className="text-center m-4">
        Patient Data
      </Typography>

      {getData.length > 0 ? (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Patient ID</th>
              <th>Phone</th>
              <th>Payment</th>
              <th>Doctor</th>
              <th>Option</th>
            </tr>
          </thead>
          <tbody>
            {getData.map((eachData, index) => (
              <tr key={eachData.id}>
                <td>{index + 1}</td>
                <td>{eachData.fullname}</td>
                <td>{eachData.patientid}</td>
                <td>{eachData.phn}</td>
                <td>{eachData.payment}</td>
                <td>{eachData.doctor}</td>
                <td>
                  <button
                    onClick={() => editClick(eachData)}
                    className="btn btn-primary btn-sm"
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteClick(eachData.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <Typography className="text-center">No patient is added</Typography>
      )}
    </>
  );
};

export default Home;
