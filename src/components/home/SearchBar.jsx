import styles from "@/assets/css/home/searchbar.module.css";

export default function SearchBar(){

return(

<div className={styles.search}>

<i className="fa-solid fa-magnifying-glass"></i>

<input
placeholder="Search companions, services..."
/>

</div>

)

}