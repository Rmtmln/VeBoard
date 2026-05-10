//hiasan log doang

const RED = "\x1b[31m";
const RESET = "\x1b[0m";
const CYAN = "\x1b[36m";

const LINE = "\n==================================================\n";

const bannerInfo = `${CYAN}${LINE}${RESET}`
const bannerError = `${RED}${LINE}${RESET}`

export {bannerInfo, bannerError};