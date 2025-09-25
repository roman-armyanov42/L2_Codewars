function ipv4Parser(ip, mask) {
  const ipSplit = ip.split(".").map(Number);
  const maskSplit = mask.split(".").map(Number);
  var networkBlock = "";
  var hostIdentifier = "";

  ipSplit.forEach(function (x, i) {
    networkBlock += (ipSplit[i] & maskSplit[i]).toString();
    hostIdentifier += (ipSplit[i] & ~maskSplit[i]).toString();
    if (i < ipSplit.length - 1) {
      networkBlock += ".";
      hostIdentifier += ".";
    }
  });
  return [networkBlock, hostIdentifier];
}
