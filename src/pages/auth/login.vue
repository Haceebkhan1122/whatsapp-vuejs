<template>
    <section class="loginPage">
        <Header />
        <div class="container">
            <div class="row">
                <div class="col-lg-10 mx-auto">
                    <div class="boxLogin">
                        <div class="boxLoginLeft">
                            <img :src="loginimage" class="img-fluid">
                        </div>
                        <div class="boxLoginRight">

                            <Login />
                        </div>
                    </div>
                    <div class="row my-4">
                        <div class="col-lg-6 p-0">
                            <div class="appLogoes">
                                <a href="https://apps.apple.com/pk/app/meri-sehat/id1643174046" target="_blank"
                                    rel="noopener" class="store-link">
                                    <img :src="appstore1" class="img-fluid" alt="App Store">
                                </a>
                                <a href="https://play.google.com/store/apps/details?id=pk.merisehat.app&pli=1"
                                    target="_blank" rel="noopener" class="store-link">
                                    <img :src="appstore2" class="img-fluid" alt="Google Play">
                                </a>
                            </div>
                        </div>
                        <div class="col-lg-6">
                            <p class="bottomText">By verifying your number you agree to the terms and conditions of our
                                app</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<script setup>
import Header from '@/components/layouts/header/Header.vue'
import loginimage from '../../../src/assets/images/loginimage.png';
import Login from '@/components/layouts/login/loginForm.vue'
import appstore1 from "../../../src/assets/images/appstore1.png"
import appstore2 from "../../../src/assets/images/appstore2.png"
</script>
<style scoped>
.bottomText {
    color: rgba(15, 52, 90, 0.60);
    text-align: center;
    font-family: "Satoshi-Regular";
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    width: 312px;
    margin: 0 auto;
}

.appLogoes {
    display: flex;
    justify-content: center;
    gap: 20px;
}

.loginPage {
    background: #EEF1FA;
    /* height: 100vh ; */

}

.boxLogin {
    display: flex;
    height: 650px;
    margin-top: 30px;

}

.boxLoginLeft {
    width: 50%;
    border-radius: 37.5px 0 0 150px;
    background: linear-gradient(325deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #9BF9DA;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;

}

.boxLoginLeft img {
    width: 100%;
    height: 100%;
}

.boxLoginRight {
    width: 50%;
    border-radius: 0 150px 37.5px 0;
    background: #FFF;
    display: flex;
    justify-content: center;
    align-items: center;
}

.radioBox {
    position: relative;
    border-bottom: 1px solid rgba(173, 189, 206, 0.50);
    padding-bottom: 10px;
    margin-bottom: 10px;
}

.store-link {
  text-decoration: none !important;
  color: inherit !important;
  background: none !important;
  outline: none !important;
  box-shadow: none !important;
}
.store-link:hover,
.store-link:focus,
.store-link:active {
  text-decoration: none !important;
  color: inherit !important;
  background: none !important;
  outline: none !important;
  box-shadow: none !important;
}
</style>