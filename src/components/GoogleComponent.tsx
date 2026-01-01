const GoogleComponent = () => {
    const containerStyle: React.CSSProperties = {
        padding: "10px",
        color: '#4285f4',
        textAlign: "center",
        margin: "20px"
    };
    const containerClassName:string = "bg-blue-300/50 shadow-lg rounded-lg";
    const paragraphStyle: React.CSSProperties = {
        fontSize: "1.2rem",
        color: "#34a853"
    };

  return (
    <div style={containerStyle} className={containerClassName}>
        <h1 className="text-2xl font-bold">Google</h1>
        <p style={paragraphStyle}>Orgnazing the world's information.</p>
    </div>
  )
}
export default GoogleComponent;