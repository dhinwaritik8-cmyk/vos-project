import '@google/model-viewer';


export default function ModelViewer({ url }) {

  return (

    <model-viewer

      src={url}

      alt="3D Property Walkthrough"

      camera-controls

      auto-rotate

      shadow-intensity="1"

      style={{
        width:"100%",
        height:"600px",
        background:"#f5f5f5",
      }}

    />

  );

}