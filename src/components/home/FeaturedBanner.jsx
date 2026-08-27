import styles from "@/assets/css/home/featuredbanner.module.css";

export default function FeaturedBanner(){

return(

<section className={styles.banner}>

<div className={styles.left}>

<span>

Companion of the Week

</span>

<h2>

Find someone who makes every outing memorable.

</h2>

<p>

Whether it's shopping, coffee, movies, travel or helping your loved ones reach their appointments safely—we're here for every journey.

</p>

<button>

Book Companion

</button>

</div>

<div className={styles.right}>

<img
src="/images/banner.png"
alt="Banner"
/>

</div>

</section>

)

}