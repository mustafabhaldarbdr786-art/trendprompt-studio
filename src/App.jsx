import { useState } from "react";

export default function TrendPromptStudio() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [generatedImage, setGeneratedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const prompts = [
    "Flash Portrait",
    "Beach Sunset",
    "Street Glow",
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setSelectedImage(URL.createObjectURL(file));
    }
  };

  const generateAIImage = async () => {
  if (!selectedPrompt) {
    alert("Please select a prompt first");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/stabilityai/stable-diffusion-xl-base-1.0",
      {
        method: "POST",
        headers: {
          Authorization:
            "Bearer YOUR_vZvBVIdLwtPVhvQGqOcurCowmCgnJpTBAt",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `${selectedPrompt}, ultra realistic, cinematic, 4k`,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.log(error);

      alert("Server busy. Try again after 30 seconds.");

      setLoading(false);
      return;
    }

    const blob = await response.blob();

    const imageUrl = URL.createObjectURL(blob);

    setGeneratedImage(imageUrl);
  } catch (error) {
    console.error(error);

    alert("Connection failed.");
  }

  setLoading(false);
};

  return (
    <div
      style={{
        backgroundColor: "#000",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          marginBottom: "20px",
        }}
      >
        TrendPrompt Studio
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      {selectedImage && (
        <div style={{ marginTop: "30px" }}>
          <img
            src={selectedImage}
            alt="Uploaded"
            style={{
              width: "320px",
              borderRadius: "20px",
            }}
          />
        </div>
      )}

      {selectedPrompt && (
        <h2 style={{ marginTop: "20px" }}>
          {selectedPrompt}
        </h2>
      )}

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => setSelectedPrompt(prompt)}
            style={{
              background: "#7c3aed",
              color: "white",
              border: "none",
              padding: "14px 20px",
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {prompt}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={generateAIImage}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "16px 24px",
            borderRadius: "14px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          {loading ? "Generating..." : "Generate AI Image"}
        </button>
      </div>

      {generatedImage && (
        <div style={{ marginTop: "40px" }}>
          <h2>AI Generated Image</h2>

          <img
            src={generatedImage}
            alt="Generated"
            style={{
              width: "350px",
              borderRadius: "20px",
            }}
          />

          <div style={{ marginTop: "20px" }}>
            <a
              href={generatedImage}
              download="ai-image.png"
              style={{
                background: "#22c55e",
                color: "white",
                padding: "14px 20px",
                borderRadius: "12px",
                textDecoration: "none",
              }}
            >
              Download AI Image
            </a>
          </div>
        </div>
      )}
    </div>
  );
}