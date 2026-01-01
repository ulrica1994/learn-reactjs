import styles from './AmazonComponent.module.css'
const AmazonComponent = () => {
  return (
    // 使用 module.css 样式, 避免全局样式冲突
    <div className={styles['amazon-container']}>
        <h1 className={styles['amazon-title']}>Amazon</h1>
        <p className={styles['amazon-paragraph']}>Work hard. Have fun. Make history.</p>
    </div>
  )
}
export default AmazonComponent;