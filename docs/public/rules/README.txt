Rule sets used by the configuration templates on https://clash.md/guide/config/best-practice

Advertising and privacy
-----------------------

These files are copied unchanged from MetaCubeX/meta-rules-dat, which builds
them from v2fly/domain-list-community.

Source:  https://github.com/MetaCubeX/meta-rules-dat (branch meta)
Commit:  113ba83fab9e7ac20a4ea7608764270ec7baa662 (2026-12-13)
License: GNU General Public License v3.0, see COPYING-meta-rules-dat
Data:    https://github.com/v2fly/domain-list-community, MIT License,
         see LICENSE-domain-list-community

File                          Behavior   Copied from
category-ads-all.mrs          domain     geo/geosite/category-ads-all.mrs
AdvertisingLite_Domain.mrs    domain     geo/geosite/category-ads-all.mrs
Privacy_Domain.mrs            domain     geo/geosite/category-ads-all@telemetry.mrs
AdvertisingLite.yaml          classical  geo/geosite/classical/category-ads-all.yaml
Privacy.yaml                  classical  geo/geosite/classical/category-ads-all@telemetry.yaml

The templates use category-ads-all.mrs. The other four keep the addresses of
earlier templates working: until 2026-12 they held blackmatrix7 lists of the
same names. The telemetry list is part of category-ads-all.

The text lists the .mrs files hold are in source/ (category-ads-all.list,
category-ads-all@telemetry.list).

Apple and China
---------------

These files are blackmatrix7/ios_rule_script rule lists. The .mrs files are
converted to the mihomo MRS format with their entries unchanged; the .yaml
files are copied as they are.

Source:  https://github.com/blackmatrix7/ios_rule_script
Commit:  0b6897dc17e0c513d25449c935a9694818e32f0c
         (the repository's final commit, 2026-10-27; the repository is archived)
License: GNU General Public License v2.0, see COPYING

The lists the .mrs files were converted from are in source/.

File                          Behavior   Copied or converted from
Apple_Domain.mrs              domain     rule/Clash/Apple/Apple_Domain_For_Clash.txt
ChinaMax_Domain.mrs           domain     rule/Clash/ChinaMax/ChinaMax_Domain_For_Clash.txt
ChinaMax_IP.mrs               ipcidr     rule/Clash/ChinaMax/ChinaMax_IP.txt
Apple.yaml                    classical  rule/Clash/Apple/Apple.yaml
ChinaMax.yaml                 classical  rule/Clash/ChinaMax/ChinaMax.yaml

ChinaMax_IP.txt also lists one autonomous system number (132203). The MRS
ipcidr format holds only address ranges, so that entry is not in
ChinaMax_IP.mrs.
