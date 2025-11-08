// import moment from "moment";

// function dateToFromNowDaily(myDate: any) {
//   // get from-now for this date
//   // console.log('date', myDate);
//   const fromNow = moment(myDate).fromNow();
//   // var fromNow = <Moment fromNow>{myDate}</Moment>

//   return fromNow;
// }

// export default dateToFromNowDaily;

// export function dateToNow(myDate: any) {
//   // get from-now for this date
//   // console.log('date', myDate);

//   const toNow = moment(myDate).toNow(true);
//   // var fromNow = <Moment fromNow>{myDate}</Moment>

//   return toNow;
// }

// export function dateFormater(date: any, format?: string) {
//   return moment(date).format(format || "YYYY-MM-DD • hh:mm a");
// }

// export const getTimeVal = (date: any) =>
//   moment(date).isBetween(moment().subtract(1, "day"), undefined)
//     ? dateToFromNowDaily(date)
//     : dateFormater(date);
export {};
