<script setup></script>
<template>
    <section class="authorizationBlock">
        <h3>Вход</h3>
        <form action="">
            <article class="authorizationFormTextField">
                <label for="">Адрес электронной почты</label>
                <input type="text">
            </article>
            <article class="authorizationFormTextField">
                <label for="">Пароль</label>
                <input type="text">
            </article>
            <article class="authorizationFormTextField">
                <label for="">Подтверждение пароля</label>
                <input type="text">
            </article>
            <button>Войти</button>
        </form>
        <a href="/account_restoration" class="optionalText">Забыли пароль?</a>
        <a href="" class="optionalText">Нет аккаунта?</a>
    </section>
</template>
<style scoped>
.authorizationBlock {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    width: 520px;
    height: 650px;
    background-color: rgb(255, 255, 255);
    box-shadow: 0px 1px 2px 1px rgba(0, 0, 0, 0.25);
    border: none;
    border-radius: 15px;
    h3 {
        font-size: 32px;
    }
}
form {
    height: 60%;
    width: 75%;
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
button {
    border: none;
    border-radius: 10px;
    width: 300px;
    height: 50px;
    background-color: white;
    box-shadow: 0px 1px 2px 1px rgba(0, 0, 0, 0.25);
    cursor: pointer;
}
button:hover {
    box-shadow: none;
    filter: brightness(0.95);
}
.authorizationFormTextField {
    width: 100%;
    font-size: larger;
    input {
        background-color: rgb(245, 245, 245);
        height: 28px;
        width: 100%;
        font-size: 20px;
        border: none;
        border-radius: 5px;
    }
}
.authorizationCheckbox {
    display: flex;
    font-size:small;
}
</style>