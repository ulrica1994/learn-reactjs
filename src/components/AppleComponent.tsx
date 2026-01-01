import './AppleComponent.css'
const AppleComponent = () => {
  return (
    //使用外联样式文件
    <div className="apple-container bg-gray-300/50 shadow-lg rounded-lg">
        <h1 className="text-2xl font-bold">Apple</h1>
        <p className="apple-paragraph">Think different.</p>
    </div>
  )
}
export default AppleComponent;