/**
 * @param {string} fromTime - The current time in elf format
 * @param {string} takeOffTime - The take off time in elf format
 * @returns {number} The time in seconds until take off
 */
export function timeUntilTakeOff(fromTime: string, takeOffTime: string): number {
  // Format Date in js: "2025-12-07T10:30:00Z"

  const formatedDate = (dateString: string) => {
    const dateStr = dateString.split(' ').at(0)!
      .replaceAll('*', '-')
      .replaceAll('@', 'T')
      .replaceAll('|', ':');

    return new Date( dateStr + 'Z' );
  }

  const fromTimeDate = formatedDate( fromTime );
  const takeOffTimeDate = formatedDate( takeOffTime );

  return Math.floor((takeOffTimeDate.getTime() - fromTimeDate.getTime()) / 1000);
}

const takeoff = '2025*12*25@00|00|00 NP'

// desde el 24 diciembre 2025, 23:59:30, 30 segundos antes del despegue
console.log(timeUntilTakeOff('2025*12*24@23|59|30 NP', takeoff))
// 30

// justo en el momento exacto
console.log(timeUntilTakeOff('2025*12*25@00|00|00 NP', takeoff))
// 0

// 12 segundos después del despegue
console.log(timeUntilTakeOff('2025*12*25@00|00|12 NP', takeoff))
// -12