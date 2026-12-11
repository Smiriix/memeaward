document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("[type='submit']").addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelector("#token").value = '';

        const input = document.querySelector("#link"),
            urlItem = new URL(input.value),
            token = urlItem.searchParams.get("obsToken");

        if (!token) {

            alert("Вы не указали ссылку для OBS");
            return false;
        }

        document.querySelector("#token").value = token;
    });
    document.querySelector("#token").addEventListener("click", (e) => {
        e.target.select();
        document.execCommand("copy");
        alert("Токен был скопирован");
    });
});