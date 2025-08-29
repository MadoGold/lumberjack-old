import BlogCard from "../../components/BlogCard";

import styles from "./BlogPage.module.scss"

const BlogPage = ({ cards }) => {

  return (
    <div className={styles.blog}>
      <div className={styles.blog__container}>
        <h2 className={styles.blog__title}>Блог</h2>
        <div className={styles.blog__grid}>
          {cards.map(card => (
            <BlogCard
              {...card}
              key={card.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
