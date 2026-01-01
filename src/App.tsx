const  App = () =>{

  return (
    /* 空标签是 React.Fragment 的缩写，用于在组件中返回多个元素 */
    <>
      <h1>Your First Component</h1>
      <p>This is a paragraph</p>
      {/* 在 HTML 中，自动闭合的标签,在 JSX中必须显式闭合 */}
      <img src="images/01.jpg" alt="Leaf" width="300" />
      {/* JSX中标签属性使用驼峰规则 */}
      <input type="text" placeholder="Enter your name" autoComplete="off"/>
    </>
  )
}

export default App
