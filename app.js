const commands = [
  { c: "Базовая диагностика", a: "show version", d: "Показать версию IOS, модель, uptime и базовую информацию об устройстве." },
  { c: "Базовая диагностика", a: "show running-config", d: "Показать текущую конфигурацию из RAM." },
  { c: "Базовая диагностика", a: "show startup-config", d: "Показать сохраненную конфигурацию из NVRAM." },
  { c: "Базовая диагностика", a: "show ip interface brief", d: "Кратко показать интерфейсы, IP-адреса и их состояние." },
  { c: "Базовая диагностика", a: "show interfaces GigabitEthernet0/0", d: "Показать подробную статистику интерфейса GigabitEthernet0/0." },
  { c: "Базовая диагностика", a: "show interfaces GigabitEthernet0/0 counters errors", d: "Показать ошибки на интерфейсе GigabitEthernet0/0." },
  { c: "Базовая диагностика", a: "show interfaces trunk", d: "Показать trunk-порты и разрешенные VLAN." },
  { c: "Базовая диагностика", a: "show logging", d: "Показать системный журнал устройства." },
  { c: "Базовая диагностика", a: "show processes cpu sorted", d: "Показать процессы, отсортированные по нагрузке CPU." },
  { c: "Базовая диагностика", a: "show processes cpu history", d: "Показать историю загрузки CPU." },
  { c: "Базовая диагностика", a: "show processes memory sorted", d: "Показать процессы, отсортированные по использованию памяти." },
  { c: "Базовая диагностика", a: "show hosts", d: "Показать таблицу host/DNS-записей на устройстве." },

  { c: "Маршрутизация", a: "show ip route", d: "Показать таблицу IPv4-маршрутизации." },
  { c: "Маршрутизация", a: "show ip route 192.168.2.0", d: "Показать маршрут к сети 192.168.2.0." },
  { c: "Маршрутизация", a: "ip route 0.0.0.0 0.0.0.0 1.2.3.1", d: "Добавить маршрут по умолчанию через 1.2.3.1." },
  { c: "Маршрутизация", a: "ip route 0.0.0.0 0.0.0.0 1.2.3.1 1", d: "Добавить default route через 1.2.3.1 с административной дистанцией 1." },
  { c: "Маршрутизация", a: "ip route 0.0.0.0 0.0.0.0 1.2.3.9 10", d: "Добавить резервный default route через 1.2.3.9 с AD 10." },
  { c: "Маршрутизация", a: "show ip ospf neighbor", d: "Показать соседей OSPF." },
  { c: "Маршрутизация", a: "show ip ospf database", d: "Показать базу данных OSPF LSDB." },
  { c: "Маршрутизация", a: "show ip eigrp neighbors", d: "Показать соседей EIGRP." },
  { c: "Маршрутизация", a: "show bgp summary", d: "Показать краткое состояние BGP-соседств." },
  { c: "Маршрутизация", a: "show ip route bgp", d: "Показать маршруты, полученные через BGP." },
  { c: "Маршрутизация", a: "show bgp neighbors 1.2.3.1", d: "Показать подробности BGP-соседа 1.2.3.1." },

  { c: "BGP", a: "router bgp 65001", d: "Перейти в конфигурацию BGP-процесса AS 65001." },
  { c: "BGP", a: "neighbor 1.2.3.1 remote-as 100", d: "Задать BGP-соседа 1.2.3.1 в удаленной AS 100." },
  { c: "BGP", a: "neighbor 1.2.3.1 description ISP_A", d: "Добавить описание ISP_A для BGP-соседа 1.2.3.1." },
  { c: "BGP", a: "neighbor 1.2.3.1 route-map FROM_ISP in", d: "Применить route-map FROM_ISP на вход от BGP-соседа." },
  { c: "BGP", a: "neighbor 1.2.3.1 route-map PREFER_ISP_A in", d: "Применить входной route-map для повышения предпочтения ISP_A." },
  { c: "BGP", a: "network 5.5.5.0 mask 255.255.255.0", d: "Анонсировать сеть 5.5.5.0/24 в BGP." },
  { c: "BGP", a: "maximum-paths 2", d: "Разрешить до двух параллельных BGP-маршрутов." },
  { c: "BGP", a: "route-map PREFER_ISP_A permit 10", d: "Создать permit-секцию 10 route-map PREFER_ISP_A." },
  { c: "BGP", a: "set local-preference 200", d: "Установить local preference 200 для выбранных BGP-маршрутов." },

  { c: "PPPoE", a: "interface Dialer2", d: "Перейти в конфигурацию интерфейса Dialer2." },
  { c: "PPPoE", a: "encapsulation ppp", d: "Включить PPP-инкапсуляцию на dialer-интерфейсе." },
  { c: "PPPoE", a: "ip address negotiated", d: "Получить IP-адрес на интерфейс через переговоры PPP." },
  { c: "PPPoE", a: "ppp chap hostname Fred", d: "Задать CHAP-логин Fred." },
  { c: "PPPoE", a: "ppp chap password Barney", d: "Задать CHAP-пароль Barney." },
  { c: "PPPoE", a: "ip mtu 1492", d: "Поставить MTU 1492 для PPPoE." },
  { c: "PPPoE", a: "ip tcp adjust-mss 1452", d: "Поставить TCP MSS 1452 для PPPoE." },
  { c: "PPPoE", a: "dialer pool 1", d: "Привязать dialer-интерфейс к pool 1." },
  { c: "PPPoE", a: "pppoe enable", d: "Включить PPPoE на физическом интерфейсе." },
  { c: "PPPoE", a: "pppoe-client dial-pool-number 1", d: "Привязать PPPoE-клиент к dial pool 1." },
  { c: "PPPoE", a: "show pppoe session", d: "Показать PPPoE-сессии." },
  { c: "PPPoE", a: "show interfaces Dialer1", d: "Показать состояние и статистику интерфейса Dialer1." },

  { c: "NAT", a: "ip nat inside source static 192.168.1.100 5.5.5.10", d: "Создать статический NAT один-к-одному." },
  { c: "NAT", a: "ip nat inside source static tcp 192.168.1.100 80 5.5.5.5 80", d: "Пробросить TCP/80 с внешнего IP на внутренний сервер." },
  { c: "NAT", a: "ip nat inside source static tcp 192.168.1.102 22 5.5.5.5 2222", d: "Пробросить внешний TCP/2222 на SSH внутреннего хоста." },
  { c: "NAT", a: "ip nat pool MY_POOL 5.5.5.1 5.5.5.10 netmask 255.255.255.0", d: "Создать NAT-пул MY_POOL." },
  { c: "NAT", a: "ip nat inside source list NAT_CLIENTS pool MY_POOL", d: "Включить динамический NAT из ACL NAT_CLIENTS в пул MY_POOL." },
  { c: "NAT", a: "ip nat inside source list PAT_CLIENTS interface GigabitEthernet0/1 overload", d: "Включить PAT через адрес внешнего интерфейса." },
  { c: "NAT", a: "ip nat inside", d: "Пометить интерфейс как внутренний для NAT." },
  { c: "NAT", a: "ip nat outside", d: "Пометить интерфейс как внешний для NAT." },
  { c: "NAT", a: "show ip nat translations", d: "Показать таблицу NAT-трансляций." },
  { c: "NAT", a: "show ip nat statistics", d: "Показать статистику NAT." },
  { c: "NAT", a: "clear ip nat translation *", d: "Очистить все динамические NAT-трансляции." },

  { c: "ACL", a: "access-list 10 permit 192.168.1.0 0.0.0.255", d: "Разрешить сеть 192.168.1.0/24 в standard ACL 10." },
  { c: "ACL", a: "access-list 10 deny any", d: "Запретить все остальное в ACL 10." },
  { c: "ACL", a: "access-list 101 permit tcp any host 10.0.0.5 eq 80", d: "Разрешить HTTP к хосту 10.0.0.5 в extended ACL 101." },
  { c: "ACL", a: "access-list 101 permit tcp any host 10.0.0.5 eq 443", d: "Разрешить HTTPS к хосту 10.0.0.5 в extended ACL 101." },
  { c: "ACL", a: "access-list 101 permit icmp any any", d: "Разрешить ICMP-трафик в ACL 101." },
  { c: "ACL", a: "access-list 101 deny ip any any", d: "Запретить весь IP-трафик в ACL 101." },
  { c: "ACL", a: "ip access-list standard BLOCK_HOSTS", d: "Создать именованный standard ACL BLOCK_HOSTS." },
  { c: "ACL", a: "ip access-list extended FILTER_WEB", d: "Создать именованный extended ACL FILTER_WEB." },
  { c: "ACL", a: "ip access-group 101 in", d: "Применить IPv4 ACL 101 на вход интерфейса." },
  { c: "ACL", a: "ip access-group 102 out", d: "Применить IPv4 ACL 102 на выход интерфейса." },
  { c: "ACL", a: "ipv6 access-list FILTER_V6", d: "Создать IPv6 ACL FILTER_V6." },
  { c: "ACL", a: "ipv6 traffic-filter FILTER_V6 in", d: "Применить IPv6 ACL FILTER_V6 на вход интерфейса." },
  { c: "ACL", a: "show ip access-lists", d: "Показать IPv4 access lists." },
  { c: "ACL", a: "show ip access-lists FILTER_WEB", d: "Показать ACL FILTER_WEB." },
  { c: "ACL", a: "show ipv6 access-list", d: "Показать IPv6 ACL." },

  { c: "GRE", a: "interface Tunnel0", d: "Перейти в конфигурацию интерфейса Tunnel0." },
  { c: "GRE", a: "description GRE_TUNNEL_TO_REMOTE", d: "Добавить описание GRE-туннеля." },
  { c: "GRE", a: "ip address 172.16.0.1 255.255.255.252", d: "Назначить IP-адрес GRE-туннелю." },
  { c: "GRE", a: "tunnel source GigabitEthernet0/0", d: "Задать исходный интерфейс GRE-туннеля." },
  { c: "GRE", a: "tunnel destination 2.2.2.2", d: "Задать удаленный адрес GRE-туннеля." },
  { c: "GRE", a: "tunnel mode gre ip", d: "Выбрать GRE over IP как режим туннеля." },
  { c: "GRE", a: "ip mtu 1476", d: "Установить MTU 1476 для GRE-туннеля." },
  { c: "GRE", a: "ip tcp adjust-mss 1436", d: "Установить TCP MSS 1436 для GRE-туннеля." },
  { c: "GRE", a: "ip route 192.168.2.0 255.255.255.0 Tunnel0", d: "Отправить маршрут к 192.168.2.0/24 через Tunnel0." },
  { c: "GRE", a: "show interface Tunnel0", d: "Показать состояние Tunnel0." },

  { c: "DMVPN", a: "tunnel mode gre multipoint", d: "Включить multipoint GRE для DMVPN." },
  { c: "DMVPN", a: "ip nhrp network-id 1", d: "Задать NHRP network-id 1." },
  { c: "DMVPN", a: "ip nhrp authentication cisco123", d: "Задать NHRP-аутентификацию cisco123." },
  { c: "DMVPN", a: "ip nhrp nhs 1.1.1.1", d: "Задать NHS для spoke-роутера." },
  { c: "DMVPN", a: "ip nhrp map 10.0.0.1 1.1.1.1", d: "Добавить NHRP map до hub." },
  { c: "DMVPN", a: "show dmvpn", d: "Показать состояние DMVPN." },
  { c: "DMVPN", a: "show ip nhrp", d: "Показать NHRP-таблицу." },

  { c: "IPSec", a: "crypto isakmp policy 10", d: "Создать ISAKMP/IKEv1 policy 10." },
  { c: "IPSec", a: "encryption aes 256", d: "Задать AES-256 для ISAKMP policy." },
  { c: "IPSec", a: "hash sha256", d: "Задать SHA-256 hash для ISAKMP policy." },
  { c: "IPSec", a: "authentication pre-share", d: "Включить pre-shared key как метод аутентификации." },
  { c: "IPSec", a: "group 14", d: "Задать Diffie-Hellman group 14." },
  { c: "IPSec", a: "lifetime 86400", d: "Задать lifetime 86400 секунд." },
  { c: "IPSec", a: "crypto isakmp key SECRETKEY address 2.2.2.2", d: "Задать pre-shared key для peer 2.2.2.2." },
  { c: "IPSec", a: "crypto ipsec transform-set MY_SET esp-aes 256 esp-sha256-hmac", d: "Создать IPSec transform-set MY_SET." },
  { c: "IPSec", a: "crypto map MY_MAP 10 ipsec-isakmp", d: "Создать crypto map MY_MAP sequence 10." },
  { c: "IPSec", a: "set peer 2.2.2.2", d: "Задать IPSec peer 2.2.2.2 в crypto map." },
  { c: "IPSec", a: "set transform-set MY_SET", d: "Привязать transform-set MY_SET к crypto map." },
  { c: "IPSec", a: "match address CRYPTO_TRAFFIC", d: "Выбрать ACL CRYPTO_TRAFFIC как interesting traffic." },
  { c: "IPSec", a: "crypto map MY_MAP", d: "Применить crypto map MY_MAP к интерфейсу." },
  { c: "IPSec", a: "show crypto isakmp sa", d: "Показать ISAKMP security associations." },
  { c: "IPSec", a: "show crypto ipsec sa", d: "Показать IPSec security associations." },
  { c: "IPSec", a: "show crypto engine connections active", d: "Показать активные crypto engine connections." },

  { c: "QoS", a: "class-map match-all VOICE", d: "Создать class-map VOICE с логикой match-all." },
  { c: "QoS", a: "match dscp ef", d: "Матчить DSCP EF." },
  { c: "QoS", a: "match dscp af41", d: "Матчить DSCP AF41." },
  { c: "QoS", a: "match protocol rtp audio", d: "Матчить RTP audio traffic." },
  { c: "QoS", a: "policy-map QOS_POLICY", d: "Создать policy-map QOS_POLICY." },
  { c: "QoS", a: "priority 512", d: "Выделить strict priority 512 Kbps для класса." },
  { c: "QoS", a: "bandwidth percent 20", d: "Выделить классу 20 процентов полосы." },
  { c: "QoS", a: "random-detect dscp-based", d: "Включить WRED на основе DSCP." },
  { c: "QoS", a: "fair-queue", d: "Включить fair queue для class-default." },
  { c: "QoS", a: "set dscp ef", d: "Маркировать трафик DSCP EF." },
  { c: "QoS", a: "shape average 50000000", d: "Включить shaping до 50 Mbps." },
  { c: "QoS", a: "police rate 50000000 bps", d: "Ограничить трафик policing до 50 Mbps." },
  { c: "QoS", a: "conform-action transmit", d: "Передавать трафик, который укладывается в policing." },
  { c: "QoS", a: "exceed-action drop", d: "Отбрасывать трафик сверх policing." },
  { c: "QoS", a: "service-policy output QOS_POLICY", d: "Применить QOS_POLICY на выход интерфейса." },
  { c: "QoS", a: "service-policy input MARKING", d: "Применить MARKING на вход интерфейса." },
  { c: "QoS", a: "show policy-map interface GigabitEthernet0/1", d: "Показать QoS policy на интерфейсе GigabitEthernet0/1." },

  { c: "IP SLA", a: "ip sla 1", d: "Создать IP SLA operation 1." },
  { c: "IP SLA", a: "icmp-echo 8.8.8.8 source-interface GigabitEthernet0/0", d: "Настроить ICMP echo до 8.8.8.8 с source-interface G0/0." },
  { c: "IP SLA", a: "frequency 10", d: "Запускать IP SLA операцию каждые 10 секунд." },
  { c: "IP SLA", a: "timeout 3000", d: "Поставить timeout 3000 ms." },
  { c: "IP SLA", a: "ip sla schedule 1 life forever start-time now", d: "Запустить IP SLA 1 навсегда прямо сейчас." },
  { c: "IP SLA", a: "udp-jitter 10.0.0.2 16384 num-packets 20 interval 20", d: "Настроить UDP jitter probe до 10.0.0.2:16384." },
  { c: "IP SLA", a: "ip sla responder", d: "Включить IP SLA responder." },
  { c: "IP SLA", a: "track 1 ip sla 1 reachability", d: "Создать track 1 по reachability IP SLA 1." },
  { c: "IP SLA", a: "ip route 0.0.0.0 0.0.0.0 1.2.3.1 track 1", d: "Добавить default route, завязанный на track 1." },
  { c: "IP SLA", a: "show ip sla summary", d: "Показать краткую сводку IP SLA." },
  { c: "IP SLA", a: "show ip sla statistics 1", d: "Показать статистику IP SLA 1." },
  { c: "IP SLA", a: "show track", d: "Показать состояние tracking." },

  { c: "SNMP", a: "snmp-server community PUBLIC ro", d: "Создать SNMP community PUBLIC только для чтения." },
  { c: "SNMP", a: "snmp-server community PRIVATE rw", d: "Создать SNMP community PRIVATE для чтения и записи." },
  { c: "SNMP", a: "snmp-server host 10.0.0.100 version 2c PUBLIC", d: "Настроить SNMP trap host 10.0.0.100 v2c." },
  { c: "SNMP", a: "snmp-server host 10.0.0.100 version 3 priv ADMIN", d: "Настроить SNMPv3 trap host 10.0.0.100 с priv user ADMIN." },
  { c: "SNMP", a: "snmp-server enable traps interface", d: "Включить SNMP traps по интерфейсам." },
  { c: "SNMP", a: "snmp-server enable traps cpu threshold", d: "Включить SNMP traps по CPU threshold." },
  { c: "SNMP", a: "snmp-server location Ekaterinburg_DC_Room1", d: "Задать SNMP location." },
  { c: "SNMP", a: "snmp-server contact admin@company.ru", d: "Задать SNMP contact." },
  { c: "SNMP", a: "snmp-server group ADMIN_GROUP v3 priv", d: "Создать SNMPv3 group ADMIN_GROUP с privacy." },
  { c: "SNMP", a: "snmp-server user ADMIN ADMIN_GROUP v3 auth sha AUTHPASS priv aes 128 PRIVPASS", d: "Создать SNMPv3 пользователя ADMIN." },
  { c: "SNMP", a: "process cpu threshold type total rising 80 interval 5", d: "Настроить CPU threshold 80% с интервалом 5 секунд." },
  { c: "SNMP", a: "show snmp", d: "Показать SNMP-статус." },
  { c: "SNMP", a: "show snmp community", d: "Показать SNMP communities." },
  { c: "SNMP", a: "show snmp host", d: "Показать SNMP hosts." },

  { c: "SPAN / RSPAN", a: "monitor session 1 source interface GigabitEthernet0/1 both", d: "Задать source-интерфейс SPAN session 1 в обе стороны." },
  { c: "SPAN / RSPAN", a: "monitor session 1 destination interface GigabitEthernet0/8", d: "Задать destination-интерфейс SPAN session 1." },
  { c: "SPAN / RSPAN", a: "monitor session 2 source vlan 10 rx", d: "Зеркалировать входящий трафик VLAN 10 в session 2." },
  { c: "SPAN / RSPAN", a: "vlan 999", d: "Перейти в конфигурацию VLAN 999." },
  { c: "SPAN / RSPAN", a: "remote-span", d: "Сделать VLAN удаленной SPAN VLAN." },
  { c: "SPAN / RSPAN", a: "monitor session 1 destination remote vlan 999", d: "Отправить SPAN session 1 в remote VLAN 999." },
  { c: "SPAN / RSPAN", a: "monitor session 1 source remote vlan 999", d: "Использовать remote VLAN 999 как source для RSPAN." },
  { c: "SPAN / RSPAN", a: "show monitor session 1", d: "Показать SPAN/RSPAN session 1." },

  { c: "Топология", a: "show cdp neighbors detail", d: "Показать подробную информацию о CDP-соседях." },
  { c: "Топология", a: "show lldp neighbors detail", d: "Показать подробную информацию о LLDP-соседях." },
  { c: "Топология", a: "show mac address-table", d: "Показать MAC address table." },
  { c: "Топология", a: "show vlan brief", d: "Показать VLAN в кратком виде." },
  { c: "Топология", a: "show spanning-tree vlan 10", d: "Показать STP для VLAN 10." },

  { c: "Диагностика соединений", a: "ping 8.8.8.8", d: "Проверить доступность 8.8.8.8 через ICMP." },
  { c: "Диагностика соединений", a: "ping 192.168.1.1", d: "Проверить доступность 192.168.1.1." },
  { c: "Диагностика соединений", a: "ping 192.168.2.1 source GigabitEthernet0/0", d: "Пинговать 192.168.2.1 с source-interface G0/0." },
  { c: "Диагностика соединений", a: "ping www.google.com", d: "Проверить ping по DNS-имени." },
  { c: "Диагностика соединений", a: "traceroute 8.8.8.8", d: "Показать путь до 8.8.8.8." },
  { c: "Диагностика соединений", a: "telnet 192.168.1.100 80", d: "Проверить TCP-подключение к 192.168.1.100:80 через telnet." },
  { c: "Диагностика соединений", a: "show tcp brief", d: "Показать краткую таблицу TCP-сессий." },
  { c: "Диагностика соединений", a: "show udp", d: "Показать UDP-сокеты." },

  { c: "EtherChannel", a: "channel-group 1 mode active", d: "Добавить интерфейс в EtherChannel 1 через LACP active." },
  { c: "EtherChannel", a: "interface Port-channel1", d: "Перейти в конфигурацию Port-channel1." },
  { c: "EtherChannel", a: "description TO_ISP_A_LAG", d: "Добавить описание TO_ISP_A_LAG на Port-channel." },
  { c: "EtherChannel", a: "ip address 1.2.3.4 255.255.255.252", d: "Назначить IP-адрес 1.2.3.4/30." },
  { c: "Общие", a: "no shutdown", d: "Административно включить интерфейс." },
  { c: "Общие", a: "no ip address", d: "Удалить IP-адрес с интерфейса." },
  { c: "Общие", a: "permit any", d: "Разрешить любой источник в ACL." },
  { c: "Общие", a: "deny host 192.168.1.100", d: "Запретить конкретный host 192.168.1.100 в ACL." },
];

const configs = [
  {
    title: "BGP с провайдером",
    category: "BGP",
    code: `router bgp 65001
neighbor 1.2.3.1 remote-as 100
neighbor 1.2.3.1 description ISP_A
neighbor 1.2.3.1 route-map PREFER_ISP_A in
network 5.5.5.0 mask 255.255.255.0
maximum-paths 2

route-map PREFER_ISP_A permit 10
set local-preference 200`
  },
  {
    title: "PPPoE WAN",
    category: "PPPoE",
    code: `interface Dialer2
encapsulation ppp
ip address negotiated
ppp chap hostname Fred
ppp chap password Barney
ip mtu 1492
ip tcp adjust-mss 1452
dialer pool 1
no shutdown

interface GigabitEthernet0/1
no ip address
pppoe enable
pppoe-client dial-pool-number 1
no shutdown

ip route 0.0.0.0 0.0.0.0 Dialer1`
  },
  {
    title: "NAT и PAT",
    category: "NAT",
    code: `ip nat inside source static 192.168.1.100 5.5.5.10
ip nat inside source static tcp 192.168.1.100 80 5.5.5.5 80
ip nat inside source list PAT_CLIENTS interface GigabitEthernet0/1 overload

interface GigabitEthernet0/0
ip nat inside

interface GigabitEthernet0/1
ip nat outside`
  },
  {
    title: "Extended ACL на WEB",
    category: "ACL",
    code: `ip access-list extended FILTER_WEB
permit tcp any host 10.0.0.5 eq 80
permit tcp any host 10.0.0.5 eq 443
deny ip any any

interface GigabitEthernet0/0
ip access-group 101 in`
  },
  {
    title: "GRE Tunnel",
    category: "GRE",
    code: `interface Tunnel0
description GRE_TUNNEL_TO_REMOTE
ip address 172.16.0.1 255.255.255.252
tunnel source GigabitEthernet0/0
tunnel destination 2.2.2.2
tunnel mode gre ip
ip mtu 1476
ip tcp adjust-mss 1436
no shutdown

ip route 192.168.2.0 255.255.255.0 Tunnel0`
  },
  {
    title: "DMVPN Hub",
    category: "DMVPN",
    code: `interface Tunnel0
ip address 10.0.0.1 255.255.255.0
tunnel source GigabitEthernet0/0
tunnel mode gre multipoint
ip nhrp network-id 1
ip nhrp authentication cisco123
no shutdown`
  },
  {
    title: "DMVPN Spoke",
    category: "DMVPN",
    code: `interface Tunnel0
ip address 10.0.0.2 255.255.255.0
tunnel source GigabitEthernet0/0
tunnel mode gre multipoint
ip nhrp network-id 1
ip nhrp authentication cisco123
ip nhrp nhs 1.1.1.1
ip nhrp map 10.0.0.1 1.1.1.1
no shutdown`
  },
  {
    title: "IPSec Site-to-Site",
    category: "IPSec",
    code: `crypto isakmp policy 10
encryption aes 256
hash sha256
authentication pre-share
group 14
lifetime 86400

crypto isakmp key SECRETKEY address 2.2.2.2

crypto ipsec transform-set MY_SET esp-aes 256 esp-sha256-hmac
mode tunnel

ip access-list extended CRYPTO_TRAFFIC
permit ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255

crypto map MY_MAP 10 ipsec-isakmp
set peer 2.2.2.2
set transform-set MY_SET
match address CRYPTO_TRAFFIC

interface GigabitEthernet0/0
crypto map MY_MAP`
  },
  {
    title: "QoS Policy",
    category: "QoS",
    code: `class-map match-all VOICE
match dscp ef

class-map match-all VIDEO
match dscp af41

policy-map QOS_POLICY
class VOICE
priority 512
class VIDEO
bandwidth percent 20
class class-default
fair-queue

interface GigabitEthernet0/1
service-policy output QOS_POLICY`
  },
  {
    title: "IP SLA + Floating Route",
    category: "IP SLA",
    code: `ip sla 1
icmp-echo 8.8.8.8 source-interface GigabitEthernet0/0
frequency 10
timeout 3000

ip sla schedule 1 life forever start-time now

track 1 ip sla 1 reachability

ip route 0.0.0.0 0.0.0.0 1.2.3.1 track 1
ip route 0.0.0.0 0.0.0.0 1.2.3.9 10`
  },
  {
    title: "SNMPv3",
    category: "SNMP",
    code: `snmp-server location Ekaterinburg_DC_Room1
snmp-server contact admin@company.ru
snmp-server group ADMIN_GROUP v3 priv
snmp-server user ADMIN ADMIN_GROUP v3 auth sha AUTHPASS priv aes 128 PRIVPASS
snmp-server host 10.0.0.100 version 3 priv ADMIN
snmp-server enable traps interface
snmp-server enable traps cpu threshold`
  },
  {
    title: "EtherChannel LACP",
    category: "EtherChannel",
    code: `interface GigabitEthernet0/0
channel-group 1 mode active

interface GigabitEthernet0/1
channel-group 1 mode active

interface Port-channel1
description TO_ISP_A_LAG
ip address 1.2.3.4 255.255.255.252
no shutdown`
  }
];

const state = {
  category: "Все темы",
  deck: [],
  current: 0,
  correct: 0,
  total: 0,
  theme: "dark",
  config: 0
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function getStoredTheme() {
  try {
    return localStorage.getItem("network-trainer-theme");
  } catch {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    localStorage.setItem("network-trainer-theme", theme);
  } catch {
    return null;
  }
}

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,;:!?]+$/g, "");
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getFilteredCommands() {
  if (state.category === "Все темы") return commands;
  return commands.filter((item) => item.c === state.category);
}

function resetDeck() {
  state.deck = shuffle(getFilteredCommands());
  state.current = 0;
  renderQuestion();
}

function renderQuestion() {
  const mode = $("#modeSelect").value;
  const item = state.deck[state.current] || commands[0];
  $("#questionCategory").textContent = item.c;
  $("#questionIndex").textContent = `${state.current + 1} / ${state.deck.length}`;
  $("#questionText").textContent = mode === "description" ? item.d : item.a;
  $("#answerInput").value = "";
  $("#feedback").className = "feedback";
  $("#feedback").textContent = "";
  $("#answerInput").focus();
}

function expectedAnswer(item) {
  return $("#modeSelect").value === "description" ? item.a : item.d;
}

function descriptionScore(input, expected) {
  const ignored = new Set(["для", "через", "как", "или", "что", "это", "with", "the"]);
  const words = normalize(expected)
    .split(/[^a-zа-я0-9/.-]+/i)
    .filter((word) => word.length > 4 && !ignored.has(word));
  if (!words.length) return 0;
  const haystack = normalize(input);
  const hits = words.filter((word) => haystack.includes(word)).length;
  return hits / words.length;
}

function checkAnswer(event) {
  event.preventDefault();
  const item = state.deck[state.current];
  const input = $("#answerInput").value;
  const expected = expectedAnswer(item);
  const mode = $("#modeSelect").value;
  const inputNorm = normalize(input);
  const expectedNorm = normalize(expected);
  let ok = false;

  if (mode === "description") {
    ok = inputNorm === expectedNorm;
  } else {
    ok = descriptionScore(input, expected) >= 0.42;
  }

  state.total += 1;
  if (ok) state.correct += 1;
  updateScore();

  $("#feedback").className = `feedback ${ok ? "good" : "bad"}`;
  $("#feedback").textContent = ok
    ? "Верно."
    : `Пока нет.\nОтвет: ${expected}`;
}

function showHint() {
  const item = state.deck[state.current];
  const expected = expectedAnswer(item);
  const hint = $("#modeSelect").value === "description"
    ? expected.split(" ").map((part) => (part.length <= 2 ? part : `${part[0]}${"*".repeat(Math.min(part.length - 1, 6))}`)).join(" ")
    : expected.split(" ").slice(0, 6).join(" ");
  $("#feedback").className = "feedback warn";
  $("#feedback").textContent = `Подсказка: ${hint}`;
}

function showAnswer() {
  const item = state.deck[state.current];
  $("#feedback").className = "feedback warn";
  $("#feedback").textContent = `Ответ: ${expectedAnswer(item)}`;
}

function nextQuestion() {
  state.current = (state.current + 1) % state.deck.length;
  renderQuestion();
}

function updateScore() {
  $("#correctCount").textContent = state.correct;
  $("#totalCount").textContent = state.total;
}

function getInitialTheme() {
  const saved = getStoredTheme();
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  setStoredTheme(theme);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "light" ? "#f6f8f7" : "#111827");
  $("#themeToggle").setAttribute("aria-pressed", String(theme === "light"));
  $("#themeLabel").textContent = theme === "light" ? "Темная" : "Светлая";
}

function toggleTheme() {
  applyTheme(state.theme === "light" ? "dark" : "light");
}

function renderCategories() {
  const categories = ["Все темы", ...new Set(commands.map((item) => item.c))];
  $("#categorySelect").innerHTML = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function renderConfigs() {
  $("#configList").innerHTML = configs
    .map((config, index) => (
      `<button class="config-button ${index === state.config ? "is-active" : ""}" type="button" data-config="${index}">
        ${config.title}<span>${config.category}</span>
      </button>`
    ))
    .join("");
  renderConfigDetail();
}

function renderConfigDetail() {
  const config = configs[state.config];
  $("#configCategory").textContent = config.category;
  $("#configTitle").textContent = config.title;
  $("#configCode").textContent = config.code;
  $$(".config-button").forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.config) === state.config);
  });
}

function renderLibrary() {
  const term = normalize($("#searchInput").value);
  const rows = commands.filter((item) => {
    const text = normalize(`${item.c} ${item.a} ${item.d}`);
    return text.includes(term);
  });

  $("#commandList").innerHTML = rows
    .map((item) => (
      `<article class="command-row">
        <code>${item.a}</code>
        <div><strong>${item.c}</strong><span>${item.d}</span></div>
      </article>`
    ))
    .join("");
}

async function copyCurrentConfig() {
  const text = configs[state.config].code;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  $("#copyConfig").textContent = "Скопировано";
  window.setTimeout(() => {
    $("#copyConfig").textContent = "Копировать";
  }, 1100);
}

function bindEvents() {
  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".tab").forEach((tab) => tab.classList.remove("is-active"));
      $$(".panel").forEach((panel) => panel.classList.remove("is-active"));
      button.classList.add("is-active");
      $(`#${button.dataset.tab}`).classList.add("is-active");
    });
  });

  $("#answerForm").addEventListener("submit", checkAnswer);
  $("#hintButton").addEventListener("click", showHint);
  $("#answerButton").addEventListener("click", showAnswer);
  $("#nextButton").addEventListener("click", nextQuestion);
  $("#shuffleButton").addEventListener("click", resetDeck);
  $("#modeSelect").addEventListener("change", renderQuestion);
  $("#categorySelect").addEventListener("change", (event) => {
    state.category = event.target.value;
    resetDeck();
  });
  $("#configList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-config]");
    if (!button) return;
    state.config = Number(button.dataset.config);
    renderConfigDetail();
  });
  $("#copyConfig").addEventListener("click", copyCurrentConfig);
  $("#searchInput").addEventListener("input", renderLibrary);
  $("#themeToggle").addEventListener("click", toggleTheme);
}

function boot() {
  applyTheme(getInitialTheme());
  renderCategories();
  resetDeck();
  renderConfigs();
  renderLibrary();
  bindEvents();
}

boot();
