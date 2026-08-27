import styles from "@/assets/css/home/categorycard.module.css";

export default function CategoryCard({title,icon}){

return(

<div className={styles.card}>

<div className={styles.icon}>

<i className={`fa-solid ${icon}`}></i>

</div>

<h4>{title}</h4>

</div>

)

}