export const formatDate=(datein)=>{
    const date=new Date(datein);
    let day=date.getDate();
    let month=date.getMonth()+1;
    let year=date.getFullYear();

    day<10?day=`0${day}`:day;
    month<10?month=`0${month}`:month;

    return `${day}/${month}/${year}`;
}