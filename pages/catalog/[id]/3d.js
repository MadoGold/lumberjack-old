import { useRouter } from "next/router";

const Img = () => {
  const router = useRouter();
  const { id } = router.query

  // useEffect( () => {
  //   if (id === undefined) return
  //   axios.get(`/api/products`)
  //     .then((res) => {
  //       const product = res.data.find(data => data.id == id)
  //       document.getElementById('script').innerHTML = `<script async src="https://api.photomechanics.com/player/v1/player-loader.js"
  // data-photoSetId='${product?.dataPhotoId}'/>`;
  //     })
  // }, [id])
  // console.log(product?.dataPhotoId)
  console.log(id, router.query, 2)
  return (
    <div className="photomechanics__player_container">
      <script async src="https://api.photomechanics.com/player/v1/player-loader.js"
              data-photoSetId={id}></script>
    </div>
  );
};

export default Img;
