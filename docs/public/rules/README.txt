Rule sets used by the configuration templates on https://clash.md/guide/config/best-practice

Source
------

These files are copied unchanged from MetaCubeX/meta-rules-dat, which builds
them from v2fly/domain-list-community and other public data.

Source:  https://github.com/MetaCubeX/meta-rules-dat (branch meta)
Commit:  113ba83fab9e7ac20a4ea7608764270ec7baa662 (2026-12-13)
License: GNU General Public License v3.0, see COPYING-meta-rules-dat
Data:    https://github.com/v2fly/domain-list-community, MIT License,
         see LICENSE-domain-list-community

Files the templates use
-----------------------

File                          Behavior   Copied from
geosite-category-ads-all.mrs  domain     geo/geosite/category-ads-all.mrs
geosite-apple.mrs             domain     geo/geosite/apple.mrs
geosite-cn.mrs                domain     geo/geosite/cn.mrs
geoip-cn.mrs                  ipcidr     geo/geoip/cn.mrs

Earlier addresses
-----------------

Until 2026-12 the templates used blackmatrix7/ios_rule_script lists under
the names below. That repository is archived, so these addresses now serve
the lists above, and configurations made from earlier templates keep working.

File                          Behavior   Copied from
AdvertisingLite_Domain.mrs    domain     geo/geosite/category-ads-all.mrs
AdvertisingLite.yaml          classical  geo/geosite/classical/category-ads-all.yaml
Privacy_Domain.mrs            domain     geo/geosite/category-ads-all@telemetry.mrs
Privacy.yaml                  classical  geo/geosite/classical/category-ads-all@telemetry.yaml
Apple_Domain.mrs              domain     geo/geosite/apple.mrs
Apple.yaml                    classical  geo/geosite/classical/apple.yaml
ChinaMax_Domain.mrs           domain     geo/geosite/cn.mrs
ChinaMax_IP.mrs               ipcidr     geo/geoip/cn.mrs
ChinaMax.yaml                 classical  one line, DOMAIN-SUFFIX,cn

The telemetry list is part of category-ads-all. The China domain list is too
large to load as a classical rule set, so ChinaMax.yaml keeps one line and the
domains come from ChinaMax_Domain.mrs.

Text lists
----------

The entries the .mrs files hold are in source/: geosite-category-ads-all.list,
geosite-category-ads-all@telemetry.list, geosite-apple.list, geosite-cn.list
and geoip-cn.list, copied from the .list files next to each .mrs upstream.

These files are refreshed from upstream every week.
