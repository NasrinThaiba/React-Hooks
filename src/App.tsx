import FocusInput from './USEREF/FocusInput.tsx'
import PreviousValue from './USEREF/PreviousValue.tsx'
import Timer from './USEREF/Timer.tsx'
import ButtonComponent from './USEREF/Buttoncomponent.tsx'
import Cart from './USEMEMO/Cart.tsx'
import FormComponent from './USEREF/Loginin.tsx'
import WithoutMemo from './USEMEMO/Calculate.tsx'
import WithMemo from './USEMEMO/WithMemo.tsx'

import styles from "./App.module.css"




function App() {


  return (
  <div className={styles.app}>
      <div className={styles.section}>
        <FocusInput />
      </div>

      <div className={styles.section}>
        <PreviousValue />
      </div>

      <div className={styles.section}>
        <Timer />
      </div>

      <div className={styles.section}>
        <ButtonComponent />
      </div>

      <div className={styles.section}>
        <FormComponent />
      </div>

      <div className={styles.section}>
        <Cart />
      </div>

       <div className={styles.section}>
        <WithoutMemo />
      </div>

      <div className={styles.section}>
        <WithMemo />
      </div>
    </div>
  )
}


export default App
