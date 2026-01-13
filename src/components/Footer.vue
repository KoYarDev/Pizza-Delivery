<template>
  <footer class="footer">
        <div class="container">
            <div class="footer-box">
                <router-link to="/" class="footer-logo logo">
                    <img src="../assets/images/logo.png" alt="logo">
                </router-link>
                <div class="footer-nav">
                    <ul>
                        <li>Ресторан</li>
                        <li>Курьерам</li>
                        <li>Пресс-центр</li>
                        <li>Контакты</li>
                    </ul>
                </div>
                <div class="footer-social">
                    <img src="../assets/images/social/insta.svg" alt="inst">
                    <img src="../assets/images/social/facebook.svg" alt="facebook">
                    <img src="../assets/images/social/VK.svg" alt="vk">
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
export default {

}
</script>

<style scoped>
.footer {
    display: flex;
    align-items: center;
    min-height: 156px;
    padding: 60px 0;

}

.footer-box {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 36px;
    flex-wrap: wrap;
}

.footer-nav {
    flex-grow: 1;
}

.footer-nav ul {
    display: flex;
    align-items: center;
    gap: 15px;
    list-style: none;
    flex-wrap: wrap;
}

.footer-social {
    display: flex;
    gap: 21px;
    align-items: center;
    justify-content: flex-end;
}

.footer-social img {
    width: 25px;
    height: 25px;
}

.footer-social img:nth-last-child(1) {
    width: 35px;
}
</style>


