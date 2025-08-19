const typeConsole=(type="log")=>{
    if(typeof console[type] === "function") {
        return console[type](`Đây là type ${type}`);
    }else{
        console.log(`Phương thức không hợp lệ: ${type}`);
        return null;
    }
}
typeConsole();
typeConsole("warn");
typeConsole("error");
typeConsole("info");
typeConsole("debug");