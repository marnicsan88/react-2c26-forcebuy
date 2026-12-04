import style from './Filter.module.css'
const Filter = () => {
    return (
        <div className={style.filterContainer}>
            <input type='text' placeholder='Buscar productos...' style={{fontFamily:"Anta",width:"80%",padding:"0.5rem",height:"1.5rem",borderRadius:"5rem",fontSize:"1rem",border:"none"}}/>
            <div className={style.btnFilterContainer}> 
                <a href="">Todas</a>
                <a href="">Jedi</a>
                <a href="">Padawan</a>
                <a href="">Sith</a>
            </div>
        </div>
    )   
}

export default Filter;