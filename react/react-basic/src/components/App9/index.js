function App9({startDate, endDate}) {
    let years = endDate.getFullYear() - startDate.getFullYear();
    let months = endDate.getMonth() - startDate.getMonth();
    let days = endDate.getDate() - startDate.getDate();
    let hours = endDate.getHours() - startDate.getHours();
    let minutes = endDate.getMinutes() - startDate.getMinutes();
    let seconds = endDate.getSeconds() - startDate.getSeconds();

    // 处理负数差异
    if (seconds < 0) {
        minutes--;
        seconds += 60;
    }
    if (minutes < 0) {
        hours--;
        minutes += 60;
    }
    if (hours < 0) {
        days--;
        hours += 24;
    }
    if (days < 0) {
        // 跨月的情况
        months--;
        // 获取上个月的天数
        let tempDate = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
        days += tempDate.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    let timeGap = ""

    if (years > 0) {
        timeGap += years + "年"
    }
    if (months > 0) {
        timeGap += months + "月"
    }
    if (days > 0) {
        timeGap += days + "日"
    }
    if (hours > 0) {
        timeGap += hours + "时"
    }
    if (minutes > 0) {
        timeGap += minutes + "分"
    }
    if (seconds > 0) {
        timeGap += seconds + "秒"
    }
    console.log(years, months, days, hours, minutes, seconds)


    return <div>
        <div>
            {timeGap}
        </div>
        <div>
            {years + "年" + months + "月" + days + "日" + hours + "时" + minutes + "分" + seconds + "秒"}
        </div>
    </div>

}


export default App9
