interface UserInfo {
  name: string;
  age: number;
  location: string;
}
const  App = () =>{
  const userName:string = 'Alice Smith';
  const greetUser = (name:string):string =>{
    return `Hello, ${name}!`;
  }
  const userInfo:UserInfo = {
    name: 'Alice Smith',
    age: 30,
    location: 'New York'
  }
  // inline style object,使用驼峰规则
  const titleStyle: React.CSSProperties = {
    color: 'blue',
    fontSize: '24px',
    textAlign: 'center'
  }

  return (
    /* 空标签是 React.Fragment 的缩写，用于在组件中返回多个元素 */
    <>
      {/* 使用 inline style */}
      <h1 style={titleStyle}>Your First Component</h1>
      <p>This is a paragraph</p>
      {/* 在 HTML 中，自动闭合的标签,在 JSX中必须显式闭合 */}
      <img src="images/01.jpg" alt="Leaf" width="300" />
      {/* JSX中标签属性使用驼峰规则 */}
      <input type="text" placeholder="Enter your name" autoComplete="off"/>
      {/* Referncing a JavaaScript variable */}
      <p>Your name is: {userName}</p>
      {/* Calling a JavaScript function */}
      <p>Greeting: {greetUser(userName)}</p>
      {/* Referencing a JavaScript object property */}
      <p>User Info: {userInfo.name}, {userInfo.age}, {userInfo.location}</p>
    </>
  )
}

export default App
