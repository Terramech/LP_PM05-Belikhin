<script setup>
import ErrorPopup from '@/components/ErrorPopup.vue';
import {ref} from "vue"
let register = (name, email, password, passwordConfirm, phoneNumber, checkbox1) => {
    if (name.length == 0) {

    }
}
const error = ref({
    message: ""
})
</script>
<template>
    <section class="registrationBlock">
        <ErrorPopup v-if="!register()"
         />
        <h3>Регистрация</h3>
        <form action="">
            <article class="registrationFormTextField">
                <label for="">Имя</label>
                <input type="text">
            </article>
            <article class="registrationFormTextField">
                <label for="">Адрес электронной почты</label>
                <input type="text">
            </article>
            <article class="registrationFormTextField">
                <label for="">Пароль</label>
                <input type="text">
            </article>
            <article class="registrationFormTextField">
                <label for="">Подтверждение пароля</label>
                <input type="text">
            </article>
            <article class="registrationFormTextField">
                <label for="">Номер телефона</label>
                <input type="text">
            </article>
                <span class="registrationCheckbox"><input type="checkbox">Принимаю соглашение на обработку персональных данных</span>
                <span class="registrationCheckbox"><input type="checkbox">Хочу получать новостную рассылку на электронную почту</span>
            <button v-on:click="register()" class="registrationBtn">Зарегистрироваться</button>
        </form>
        <a href="" class="optionalText">Уже есть аккаунт?</a>
        <router-link to="/login" class="loginRedirectBtn">Войти</router-link>
    </section>
</template>
<style scoped>
.registrationBlock {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    width: 420px;
    height: 550px;
    background-color: rgb(255, 255, 255);
    box-shadow: 0px 1px 2px 1px rgba(0, 0, 0, 0.25);
    border: none;
    border-radius: 15px;
    gap: 5px;
    padding: 10px;
}
form {
    height: 80%;
    max-width: 440px;
    width: auto;
    display: flex;
    align-self: center;
    justify-self: center;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
}
.optionalText {
    font-size: smaller;
    filter: opacity(0.5);
}
.registrationBtn, .loginRedirectBtn {
    display: flex;
    border: none;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    width: 200px;
    height: 40px;
    box-shadow: 0px 1px 2px 1px rgba(0, 0, 0, 0.25);
    cursor: pointer;
}
.registrationBtn {
    background-color: forestgreen;
    color: white;
}
.registrationBtn:hover {
    box-shadow: none;
    filter: brightness(0.95);
}
.registrationFormTextField {
    width: 100%;
    font-size: small;
    input {
        background-color: rgb(245, 245, 245);
        height: 22px;
        width: 100%;
        border: none;
        border-radius: 5px;
    }
}
.registrationCheckbox {
    display: flex;
    font-size:small;
}
</style>