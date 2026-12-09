Rule sets used by the configuration templates on https://clash.md/guide/config/best-practice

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
AdvertisingLite_Domain.mrs    domain     rule/Clash/AdvertisingLite/AdvertisingLite_Domain_For_Clash.txt
Privacy_Domain.mrs            domain     rule/Clash/Privacy/Privacy_Domain_For_Clash.txt
ChinaMax_Domain.mrs           domain     rule/Clash/ChinaMax/ChinaMax_Domain_For_Clash.txt
ChinaMax_IP.mrs               ipcidr     rule/Clash/ChinaMax/ChinaMax_IP.txt
Apple.yaml                    classical  rule/Clash/Apple/Apple.yaml
AdvertisingLite.yaml          classical  rule/Clash/AdvertisingLite/AdvertisingLite.yaml
Privacy.yaml                  classical  rule/Clash/Privacy/Privacy.yaml
ChinaMax.yaml                 classical  rule/Clash/ChinaMax/ChinaMax.yaml

ChinaMax_IP.txt also lists one autonomous system number (132203). The MRS
ipcidr format holds only address ranges, so that entry is not in
ChinaMax_IP.mrs.
