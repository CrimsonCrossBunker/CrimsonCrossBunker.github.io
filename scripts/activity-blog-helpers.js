'use strict';

// 这些别名均来自 CCB/Cataclysm-DDA 的公开提交记录，并通过 GitHub
// commit/PR 元数据核实。Git 作者名和邮箱不一定等于 GitHub 登录名。
const KNOWN_LOGIN_BY_NAME = new Map([
  ['lyhglytx', 'LYHGLYTX'],
  ['g1ytx', 'LYHGLYTX'],
  ['lunaglaze', 'LunaGlaze'],
  ['李诗琪', 'LunaGlaze'],
  ['李詩琪', 'LunaGlaze'],
  ['eliadoarias', 'EliadOArias'],
  ['earias', 'EliadOArias'],
  ['lapp2333xhj', 'lapp2333xhj'],
  ['xu wu', 'lapp2333xhj'],
  ['fengdesign', 'nameless-feng'],
  ['nameless-feng', 'nameless-feng'],
  ['yuganxia', 'yuganxia'],
  ['killa-bite', 'Killa-bite'],
  ['zephyrflow', 'Killa-bite'],
  ['oncehere', 'oncehere'],
  ['wind shadow', 'OR-WindShadow'],
  ['wind shodow', 'OR-WindShadow'],
  ['minecrafthyr', 'OR-WindShadow'],
  ['or-windshadow', 'OR-WindShadow'],
  ['zihanzheng', 'ZihanZheng258'],
  ['zihan zheng', 'ZihanZheng258'],
  ['zihanzheng258', 'ZihanZheng258'],
  ['c585860', 'c585860'],
  ['liaoqi1191220430', 'QSln'],
  ['qsln', 'QSln'],
  ['lym666xd', 'Lym666XD'],
  ['neethacker', 'NeetHacker-cn'],
  ['neethacker-cn', 'NeetHacker-cn'],
  ['download0', 'download0'],
  ['konarimo', 'Konarimo'],
  ['greenlan', 'greenwlan'],
  ['greenwlan', 'greenwlan'],
  ['xianglajic', 'xianglajic'],
  ['yuebai', 'byiyuebai'],
  ['byiyuebai', 'byiyuebai'],
  ['asthmatic123', 'Asthmatic123'],
  ['martinrhan', 'martinrhan'],
  ['keahuy', 'Keahuy'],
  ['luxts', 'LuXts'],
  ['reafeather', 'RedFeatherJong'],
  ['redfeatherjong', 'RedFeatherJong'],
  ['gtax39-0435', 'Gtax39-0435'],
  ['sariusskelrets', 'SariusSkelrets'],
  ['dobbry-vechur', 'dobbry-vechur'],
  ['np4huk', 'np4Huk'],
  ['guardian dll', 'GuardianDll'],
  ['john candlebury', 'John-Candlebury'],
  ['john-candlebury', 'John-Candlebury'],
  ['maksim trukhinov', 'StriderDunedain'],
  ['oromiself', 'OromisElf'],
  ['kevin denham - avixa', 'kevindenham'],
  ['ziggyrogue', 'ZiggyRogue'],
  ['armaswiss', 'armaswiss'],
  ['jahkuba', 'jahkuba'],
  ['antonín drdácký', 'Brambor'],
  ['maya granade', 'kevingranade'],
  ['mihály verhás', 'Michael1993'],
  ['morat2255', 'Morat2255'],
  ['david seguin', 'dseguin'],
  ['eryk lepszy', 'Chazoshtare'],
  ['brambor', 'Brambor'],
  ['sharkman', 'sharkman'],
  ['dru', 'RDru'],
  ['holypedantic', 'HolyPedantic'],
  ['oleksii filonenko', 'Br1ght0ne'],
  ['evan brown', 'bobokapi'],
  ['lylesy', 'LyleSY'],
  ['enkail333', 'Enkail333'],
  ['ahhwatson', 'ahhwatson'],
  ['sergey alirzaev', 'l29ah'],
  ['explosiverunes', 'ExplosiveRunes'],
  ['kuutekitty', 'kuutekitty'],
  ['dedmemdev', 'dedmemdev'],
  ['haveric', 'haveric'],
  ['johnson', 'Relvl'],
]);

const KNOWN_LOGIN_BY_EMAIL = new Map([
  ['lyhxit@gmail.com', 'LYHGLYTX'],
  ['shiqi.luna@outlook.com', 'LunaGlaze'],
  ['2144359102@qq.com', 'EliadOArias'],
  ['swat520cn@163.com', 'lapp2333xhj'],
  ['laofeng@tutamail.com', 'nameless-feng'],
  ['601299986@qq.com', 'yuganxia'],
  ['hzl2928963@gmail.com', 'Killa-bite'],
  ['877243276@qq.com', 'Killa-bite'],
  ['2552777415@qq.com', 'OR-WindShadow'],
  ['z819932926@gmail.com', 'ZihanZheng258'],
  ['c585860@163.com', 'c585860'],
  ['2789488935@xiaomi.com', 'QSln'],
  ['yiminglu97@gmail.com', 'Lym666XD'],
  ['sxl2723724629@gmail.com', 'NeetHacker-cn'],
  ['274168617@qq.com', 'download0'],
  ['largehard404@gmail.com', 'greenwlan'],
  ['asthmatic@outlook.com', 'Asthmatic123'],
  ['martinrhan@126.com', 'martinrhan'],
  ['1776137198@qq.com', 'LuXts'],
  ['wangshujiong@gmail.com', 'RedFeatherJong'],
  ['dorchadas@gmail.com', 'Standing-Storm'],
  ['antisim009@gmail.com', 'GuardianDll'],
  ['johncandlebury@gmail.com', 'John-Candlebury'],
  ['22.valiant@gmail.com', 'np4Huk'],
  ['maks.truxinov@yandex.ru', 'StriderDunedain'],
  ['oromis.der.lehrer.eragons@freenet.de', 'OromisElf'],
  ['kdenham@avixa.org', 'kevindenham'],
  ['a7gfds835a@gmail.com', 'ZiggyRogue'],
  ['jhon.florey@gmail.com', 'armaswiss'],
  ['pr.darkman@gmail.com', 'jahkuba'],
  ['tondadrd@gmail.com', 'Brambor'],
  ['tondadrd@seznam.cz', 'Brambor'],
  ['kevin.granade@gmail.com', 'kevingranade'],
  ['misi.verhas@gmail.com', 'Michael1993'],
  ['rtlieb@yahoo.com', 'Morat2255'],
  ['davidseguin@live.ca', 'dseguin'],
  ['eryklepszy@protonmail.com', 'Chazoshtare'],
  ['sharkman.ru@gmail.com', 'sharkman'],
  ['drusekx@gmail.com', 'RDru'],
  ['asher.merrifield@gmail.com', 'HolyPedantic'],
  ['github@brightone.cloud', 'Br1ght0ne'],
  ['ebrown255@gmail.com', 'bobokapi'],
  ['lyle.sollayates@gmail.com', 'LyleSY'],
  ['enkailgaming@gmail.com', 'Enkail333'],
  ['alisonw4tson@gmail.com', 'ahhwatson'],
  ['l29ah@riseup.net', 'l29ah'],
  ['explosiverunesllc@gmail.com', 'ExplosiveRunes'],
  ['lifeisneat69@gmail.com', 'kuutekitty'],
  ['unkown3587@gmail.com', 'dedmemdev'],
  ['johnssoft@ya.ru', 'Relvl'],
]);

const DISPLAY_NAME_BY_LOGIN = new Map([
  ['lyhglytx', 'g1ytx'],
]);

function displayNameForLogin(login, fallback = '') {
  if (!login) return fallback || '未知贡献者';
  return DISPLAY_NAME_BY_LOGIN.get(String(login).toLowerCase()) || login;
}

function collapseDuplicatedName(name) {
  if (name.length % 2 !== 0) return name;
  const half = name.length / 2;
  const first = name.slice(0, half);
  const second = name.slice(half);
  return first.toLowerCase() === second.toLowerCase() ? first : name;
}

function cleanName(name) {
  const withoutCommand = String(name || '').replace(/\s*git config\b.*$/i, '').trim();
  const clean = collapseDuplicatedName(withoutCommand);
  return clean || '未知贡献者';
}

function knownLogin(name, email = '') {
  return KNOWN_LOGIN_BY_EMAIL.get(String(email).trim().toLowerCase())
    || KNOWN_LOGIN_BY_NAME.get(cleanName(name).toLowerCase())
    || null;
}

function isMergeCommitSubject(subject) {
  return /^merge(?:\s+pull\s+request\b|\s+branch\b|\s+remote-tracking\s+branch\b|\s+tag\b|\s+commit\b|\s*:)/i
    .test(String(subject || '').trim());
}

function compareContributorStats(a, b) {
  return b.commits - a.commits || a.user.name.localeCompare(b.user.name);
}

module.exports = {
  KNOWN_LOGIN_BY_NAME,
  cleanName,
  compareContributorStats,
  displayNameForLogin,
  isMergeCommitSubject,
  knownLogin,
};
