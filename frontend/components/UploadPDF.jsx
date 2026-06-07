import axios from "axios";

function UploadPDF() {

  const uploadFile = async (e) => {

    const formData = new FormData();

    formData.append("file", e.target.files[0]);

    await axios.post(
      "http://127.0.0.1:8000/upload",
      formData
    );

    alert("PDF Uploaded");
  };

  return (
    <div>
      <input type="file" onChange={uploadFile} />
    </div>
  );
}

export default UploadPDF;