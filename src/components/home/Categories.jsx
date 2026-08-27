import styles from "@/assets/css/home/categories.module.css";
import CategoryCard from "./CategoryCard";

const categories = [

{
title:"Shopping",
icon:"fa-bag-shopping"
},

{
title:"Movies",
icon:"fa-film"
},

{
title:"Travel",
icon:"fa-plane"
},

{
title:"Games",
icon:"fa-gamepad"
},

{
title:"Doctor",
icon:"fa-user-doctor"
},

{
title:"Senior Care",
icon:"fa-hands-holding"
}

];

export default function Categories(){

return(

<section className={styles.section}>

<div className={styles.heading}>

<h2>Services</h2>

<a href="#">View All</a>

</div>

<div className={styles.grid}>

{categories.map((item,index)=>(

<CategoryCard
key={index}
title={item.title}
icon={item.icon}
/>

))}

</div>

</section>

)

}