enum WeekDays {
    Monday = "Thứ Hai",
    Tuesday = "Thứ Ba",
    Wednesday = "Thứ Tư",
    Thursday = "Thứ Năm",
    Friday = "Thứ Sáu",
    Saturday = "Thứ Bảy",
    Sunday = "Chủ Nhật"
}
function printEnumValues<T>(enumObj: T): void {
    for (const key in enumObj) {
        console.log((enumObj as any)[key]);
    }
}
printEnumValues(WeekDays);
