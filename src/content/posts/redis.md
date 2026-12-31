---
title: "Redis数据类型及操作"
date: 2020-09-23
category: "Redis"
slug: "redis"
oldPath: "/2020/09/23/Redis/Redis/"
---

# Redis五大数据类型：

String（字符串）、Hash（哈希，类似java中的Map）、List（列表）、Set（集合）、Zset（sorted set,有序集合）

# 操作命令：

## 常用命令

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>DEL key</td><td>该命令用于在 key 存在时删除 key。</td></tr><tr><td>DUMP key</td><td>序列化给定 key ，并返回被序列化的值。</td></tr><tr><td>EXISTS key</td><td>检查给定 key 是否存在。</td></tr><tr><td>EXPIRE key seconds</td><td>为给定 key 设置过期时间，以秒计。</td></tr><tr><td>EXPIREAT key timestamp</td><td>EXPIREAT 的作用和 EXPIRE 类似，都用于为 key 设置过期时间。 不同在于 EXPIREAT 命令接受的时间参数是 UNIX 时间戳(unix timestamp)。</td></tr><tr><td>PEXPIRE key milliseconds</td><td>设置 key 的过期时间以毫秒计。</td></tr><tr><td>PEXPIREAT key milliseconds-timestamp</td><td>设置 key 过期时间的时间戳(unix timestamp) 以毫秒计</td></tr><tr><td>KEYS pattern</td><td>查找所有符合给定模式( pattern)的 key 。</td></tr><tr><td>MOVE key db</td><td>将当前数据库的 key 移动到给定的数据库 db 当中。</td></tr><tr><td>PERSIST key</td><td>移除 key 的过期时间，key 将持久保持。</td></tr><tr><td>PTTL key</td><td>以毫秒为单位返回 key 的剩余的过期时间。</td></tr><tr><td>TTL key</td><td>以秒为单位，返回给定 key 的剩余生存时间(TTL, time to live)。</td></tr><tr><td>RANDOMKEY</td><td>从当前数据库中随机返回一个 key 。</td></tr><tr><td>RENAME key newkey</td><td>修改 key 的名称</td></tr><tr><td>RENAMENX key newkey</td><td>仅当 newkey 不存在时，将 key 改名为 newkey 。</td></tr><tr><td>SCAN cursor [MATCH pattern] [COUNT count]</td><td>迭代数据库中的数据库键。</td></tr><tr><td>TYPE key</td><td>返回 key 所储存的值的类型。</td></tr></tbody></table>

## key：

```
Keys * :查询所有键值
exists key的名字:判断某个key是否存在
move key的名字 db库的标号：将该库的键值移动到标号库，该库移除
exprie key的名字 秒钟：设置键的过期时间，过期将被移除
ttl key:查看剩余多长时间过期，-1永不过期，-2已过期
type key:查看key为什么类型
```

![image-20200925093842215](/blogimg/image-20200925093842215.png)

## String：

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>SET key value</td><td>设置指定 key 的值</td></tr><tr><td>GET key</td><td>获取指定 key 的值。</td></tr><tr><td>GETRANGE key start end</td><td>返回 key 中字符串值的子字符</td></tr><tr><td>GETSET key value</td><td>将给定 key 的值设为 value ，并返回 key 的旧值(old value)。</td></tr><tr><td>GETBIT key offset</td><td>对 key 所储存的字符串值，获取指定偏移量上的位(bit)。</td></tr><tr><td>MGET key1 [key2..]</td><td>获取所有(一个或多个)给定 key 的值。</td></tr><tr><td>SETBIT key offset value</td><td>对 key 所储存的字符串值，设置或清除指定偏移量上的位(bit)。</td></tr><tr><td>SETEX key seconds value</td><td>将值 value 关联到 key ，并将 key 的过期时间设为 seconds (以秒为单位)。</td></tr><tr><td>SETNX key value</td><td>只有在 key 不存在时设置 key 的值。</td></tr><tr><td>SETRANGE key offset value</td><td>用 value 参数覆写给定 key 所储存的字符串值，从偏移量 offset 开始。</td></tr><tr><td>STRLEN key</td><td>返回 key 所储存的字符串值的长度。</td></tr><tr><td>MSET key value [key value …]</td><td>同时设置一个或多个 key-value 对。</td></tr><tr><td>MSETNX key value [key value …]</td><td>同时设置一个或多个 key-value 对，当且仅当所有给定 key 都不存在。</td></tr><tr><td>PSETEX key milliseconds value</td><td>这个命令和 SETEX 命令相似，但它以毫秒为单位设置 key 的生存时间，而不是像 SETEX 命令那样，以秒为单位。</td></tr><tr><td>INCR key</td><td>将 key 中储存的数字值增一。</td></tr><tr><td>INCRBY key increment</td><td>将 key 所储存的值加上给定的增量值（increment） 。</td></tr><tr><td>INCRBYFLOAT key increment</td><td>将 key 所储存的值加上给定的浮点增量值（increment） 。</td></tr><tr><td>DECR key</td><td>将 key 中储存的数字值减一。</td></tr><tr><td>DECRBY key decrement</td><td>key 所储存的值减去给定的减量值（decrement） 。</td></tr><tr><td>APPEND key value</td><td>如果 key 已经存在并且是一个字符串， APPEND 命令将指定的 value 追加到该 key 原来值（value）的末尾。</td></tr></tbody></table>

案例：

```
set/get/del/append/strlen:设值/获取值/删除键值/追加值/值长度
incr/decr/incrby/dectby:增1/减1/将 key 所储存的值加上给定的增量值（increment）/将 key 所储存的值减去给定的增量值（increment）(值必须为数字才能进行加减)。
getrange/setrange:
mset/mget/msetnx:可以多组操作
getset：先get在set
```

![image-20200925103802045](/blogimg/image-20200925103802045.png)

## List：（单值多value）

### 常用

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>BLPOP key1 [key2 ] timeout</td><td>移出并获取列表的第一个元素， 如果列表没有元素会阻塞列表直到等待超时或发现可弹出元素为止。</td></tr><tr><td>BRPOP key1 [key2 ] timeout</td><td>移出并获取列表的最后一个元素， 如果列表没有元素会阻塞列表直到等待超时或发现可弹出元素为止。</td></tr><tr><td>BRPOPLPUSH source destination timeout</td><td>从列表中弹出一个值，将弹出的元素插入到另外一个列表中并返回它； 如果列表没有元素会阻塞列表直到等待超时或发现可弹出元素为止。</td></tr><tr><td>LINDEX key index</td><td>通过索引获取列表中的元素</td></tr><tr><td>LINSERT key BEFORE/AFTER pivot value</td><td>在列表的元素前或者后插入元素</td></tr><tr><td>LLEN key</td><td>获取列表长度</td></tr><tr><td>LPOP key</td><td>移出并获取列表的第一个元素</td></tr><tr><td>LPUSH key value1 [value2]</td><td>将一个或多个值插入到列表头部</td></tr><tr><td>LPUSHX key value</td><td>将一个值插入到已存在的列表头部</td></tr><tr><td>LRANGE key start stop</td><td>获取列表指定范围内的元素</td></tr><tr><td>LREM key count value</td><td>移除列表元素</td></tr><tr><td>LSET key index value</td><td>通过索引设置列表元素的值</td></tr><tr><td>LTRIM key start stop</td><td>对一个列表进行修剪(trim)，就是说，让列表只保留指定区间内的元素，不在指定区间之内的元素都将被删除。</td></tr><tr><td>RPOP key</td><td>移除列表的最后一个元素，返回值为移除的元素。</td></tr><tr><td>RPOPLPUSH source destination</td><td>移除列表的最后一个元素，并将该元素添加到另一个列表并返回</td></tr><tr><td>RPUSH key value1 [value2]</td><td>在列表中添加一个或多个值</td></tr><tr><td>RPUSHX key value</td><td>为已存在的列表添加值</td></tr></tbody></table>

```
lpush/rpush/lrange:入/出
lpop/rpop:出并移除
lindex:按照索引下表或得元素
llen key:获取长度
lrem key：删n个value
ltrim key 开始index 结束index：截取指定范围的值后再赋值给key
rpoplpush 源列表 目的列表:底出顶进
linsert key before/after 值1 值2:值1问列表中有的值，在这个值之前之后插入
```

![image-20200925110729421](/blogimg/image-20200925110729421.png)

![image-20200925110759998](/blogimg/image-20200925110759998.png)

![image-20200925114352958](/blogimg/image-20200925114352958.png)

性能总结：

*   它是一个字符串链表，left、right都可以插入添加；
*   如果键不存在，创建新的链表；
*   如果键已存在，新增内容；
*   如果值全移除，对应的键也就消失了。
*   链表的操作无论是头和尾效率都极高，但假如是对中间元素进行操作，效率就很惨淡了。

## Set:(单值多value)（不会有重复数据）

### 常用

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>SADD key member1 [member2]</td><td>向集合添加一个或多个成员</td></tr><tr><td>SCARD key</td><td>获取集合的成员数</td></tr><tr><td>SDIFF key1 [key2]</td><td>返回给定所有集合的差集</td></tr><tr><td>SDIFFSTORE destination key1 [key2]</td><td>返回给定所有集合的差集并存储在 destination 中</td></tr><tr><td>SINTER key1 [key2]</td><td>返回给定所有集合的交集</td></tr><tr><td>SINTERSTORE destination key1 [key2]</td><td>返回给定所有集合的交集并存储在 destination 中</td></tr><tr><td>SISMEMBER key member</td><td>判断 member 元素是否是集合 key 的成员</td></tr><tr><td>SMEMBERS key</td><td>返回集合中的所有成员</td></tr><tr><td>SMOVE source destination member</td><td>将 member 元素从 source 集合移动到 destination 集合</td></tr><tr><td>SPOP key</td><td>移除并返回集合中的一个随机元素</td></tr><tr><td>SRANDMEMBER key [count]</td><td>返回集合中一个或多个随机数</td></tr><tr><td>SREM key member1 [member2]</td><td>移除集合中一个或多个成员</td></tr><tr><td>SUNION key1 [key2]</td><td>返回所有给定集合的并集</td></tr><tr><td>SUNIONSTORE destination key1 [key2]</td><td>所有给定集合的并集存储在 destination 集合中</td></tr><tr><td>SSCAN key cursor [MATCH pattern] [COUNT count]</td><td>迭代集合中的元素</td></tr></tbody></table>

```
- sadd/smembers/sismember
- scard，获取集合里面的元素个数
- srem key value 删除集合中元素
- srandmember key 某个整数(随机出几个数)
- spop key 随机出栈
- smove key1 key2 在key1里某个值 作用是将key1里的某个值赋给key2
- 数学集合类
  - 差集：sdiff
  - 交集：sinter
  - 并集：sunion
```

![image-20200925133415606](/blogimg/image-20200925133415606.png)

![image-20200925133448672](/blogimg/image-20200925133448672.png)

## Hash(哈希)：（KV模式，但V是一个键值对）

### 常用

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>HDEL key field1 [field2]</td><td>删除一个或多个哈希表字段</td></tr><tr><td>HEXISTS key field</td><td>查看哈希表 key 中，指定的字段是否存在。</td></tr><tr><td>HGET key field</td><td>获取存储在哈希表中指定字段的值。</td></tr><tr><td>HGETALL key</td><td>获取在哈希表中指定 key 的所有字段和值</td></tr><tr><td>HINCRBY key field increment</td><td>为哈希表 key 中的指定字段的整数值加上增量 increment 。</td></tr><tr><td>HINCRBYFLOAT key field increment</td><td>为哈希表 key 中的指定字段的浮点数值加上增量 increment 。</td></tr><tr><td>HKEYS key</td><td>获取所有哈希表中的字段</td></tr><tr><td>HLEN key</td><td>获取哈希表中字段的数量</td></tr><tr><td>HMGET key field1 [field2]</td><td>获取所有给定字段的值</td></tr><tr><td>HMSET key field1 value1 [field2 value2 ]</td><td>同时将多个 field-value (域-值)对设置到哈希表 key 中。</td></tr><tr><td>HSET key field value</td><td>将哈希表 key 中的字段 field 的值设为 value 。</td></tr><tr><td>HSETNX key field value</td><td>只有在字段 field 不存在时，设置哈希表字段的值。</td></tr><tr><td>HVALS key</td><td>获取哈希表中所有值。</td></tr><tr><td>HSCAN key cursor [MATCH pattern] [COUNT count]</td><td>迭代哈希表中的键值对。</td></tr></tbody></table>

### 案例

```
- hset/hget/hmset/hmget/hgetall/hdel
- hlen
- hexists key 在key里面的某个值的key
- hkeys/hvals
- hincrby/hincrbyfloat
- hsetnx
```

![image-20200925134712063](/blogimg/image-20200925134712063.png)

## ZSet

在set基础上，加一个score值。之前set是k1 v1 v2 v3，现在zset是k1 score1 v1 score2 v2

### 常用

<table><thead><tr><th>命令</th><th>描述</th></tr></thead><tbody><tr><td>ZADD key score1 member1 [score2 member2]</td><td>向有序集合添加一个或多个成员，或者更新已存在成员的分数</td></tr><tr><td>ZCARD key</td><td>获取有序集合的成员数</td></tr><tr><td>ZCOUNT key min max</td><td>计算在有序集合中指定区间分数的成员数</td></tr><tr><td>ZINCRBY key increment member</td><td>有序集合中对指定成员的分数加上增量 increment</td></tr><tr><td>ZINTERSTORE destination numkeys key [key …]</td><td>计算给定的一个或多个有序集的交集并将结果集存储在新的有序集合 key 中</td></tr><tr><td>ZLEXCOUNT key min max</td><td>在有序集合中计算指定字典区间内成员数量</td></tr><tr><td>ZRANGE key start stop [WITHSCORES]</td><td>通过索引区间返回有序集合指定区间内的成员</td></tr><tr><td>ZRANGEBYLEX key min max [LIMIT offset count]</td><td>通过字典区间返回有序集合的成员</td></tr><tr><td>ZRANGEBYSCORE key min max [WITHSCORES] [LIMIT]</td><td>通过分数返回有序集合指定区间内的成员</td></tr><tr><td>ZRANK key member</td><td>返回有序集合中指定成员的索引</td></tr><tr><td>ZREM key member [member …]</td><td>移除有序集合中的一个或多个成员</td></tr><tr><td>ZREMRANGEBYLEX key min max</td><td>移除有序集合中给定的字典区间的所有成员</td></tr><tr><td>ZREMRANGEBYRANK key start stop</td><td>移除有序集合中给定的排名区间的所有成员</td></tr><tr><td>ZREMRANGEBYSCORE key min max</td><td>移除有序集合中给定的分数区间的所有成员</td></tr><tr><td>ZREVRANGE key start stop [WITHSCORES]</td><td>返回有序集中指定区间内的成员，通过索引，分数从高到低</td></tr><tr><td>ZREVRANGEBYSCORE key max min [WITHSCORES]</td><td>返回有序集中指定分数区间内的成员，分数从高到低排序</td></tr><tr><td>ZREVRANK key member</td><td>返回有序集合中指定成员的排名，有序集成员按分数值递减(从大到小)排序</td></tr><tr><td>ZSCORE key member</td><td>返回有序集中，成员的分数值</td></tr><tr><td>ZUNIONSTORE destination numkeys key [key …]</td><td>计算给定的一个或多个有序集的并集，并存储在新的 key 中</td></tr><tr><td>ZSCAN key cursor [MATCH pattern] [COUNT count]</td><td>迭代有序集合中的元素（包括元素成员和元素分值）</td></tr></tbody></table>

### 案例

代写。。。。。。

## 配置文件介绍

redis的配置文件位于redis的安装目录下，文件名为redis.conf。可以通过config命令查看或设置配置项。

实例：

```
redis 127.0.0.1:6379> CONFIG GET loglevel
1) "loglevel"
2) "notice"
```

## 参数说明

redis。conf配置项说明如下：（不全）

<table><thead><tr><th>序号</th><th>配置项</th><th>说明</th></tr></thead><tbody><tr><td>1</td><td><code>daemonize no</code></td><td>Redis 默认不是以守护进程的方式运行，可以通过该配置项修改，使用 yes 启用守护进程（Windows 不支持守护线程的配置为 no ）</td></tr><tr><td>2</td><td><code>pidfile /var/run/redis.pid</code></td><td>当 Redis 以守护进程方式运行时，Redis 默认会把 pid 写入 /var/run/redis.pid 文件，可以通过 pidfile 指定</td></tr><tr><td>3</td><td><code>port 6379</code></td><td>指定 Redis 监听端口，默认端口为 6379，作者在自己的一篇博文中解释了为什么选用 6379 作为默认端口，因为 6379 在手机按键上 MERZ 对应的号码，而 MERZ 取自意大利歌女 Alessia Merz 的名字</td></tr><tr><td>4</td><td><code>bind 127.0.0.1</code></td><td>绑定的主机地址</td></tr><tr><td>5</td><td><code>timeout 300</code></td><td>当客户端闲置多长秒后关闭连接，如果指定为 0 ，表示关闭该功能</td></tr><tr><td>6</td><td><code>loglevel notice</code></td><td>指定日志记录级别，Redis 总共支持四个级别：debug、verbose、notice、warning，默认为 notice</td></tr><tr><td>7</td><td><code>logfile stdout</code></td><td>日志记录方式，默认为标准输出，如果配置 Redis 为守护进程方式运行，而这里又配置为日志记录方式为标准输出，则日志将会发送给 /dev/null</td></tr><tr><td>8</td><td><code>databases 16</code></td><td>设置数据库的数量，默认数据库为0，可以使用SELECT 命令在连接上指定数据库id</td></tr><tr><td>9</td><td><code>save &lt;seconds&gt; &lt;changes&gt;</code><br>Redis 默认配置文件中提供了三个条件：<br><code>save 900 1</code><br><code>save 300 10</code><br><code>save 60 10000</code><br></td><td>分别表示 900 秒（15 分钟）内有 1 个更改，300 秒（5 分钟）内有 10 个更改以及 60 秒内有 10000 个更改。<br>指定在多长时间内，有多少次更新操作，就将数据同步到数据文件，可以多个条件配合</td></tr><tr><td>10</td><td><code>rdbcompression yes</code></td><td>指定存储至本地数据库时是否压缩数据，默认为 yes，Redis 采用 LZF 压缩，如果为了节省 CPU 时间，可以关闭该选项，但会导致数据库文件变的巨大</td></tr><tr><td>11</td><td><code>dbfilename dump.rdb</code></td><td>指定本地数据库文件名，默认值为 dump.rdb</td></tr><tr><td>12</td><td><code>dir ./</code></td><td>指定本地数据库存放目录</td></tr><tr><td>13</td><td><code>slaveof &lt;masterip&gt; &lt;masterport&gt;</code></td><td>设置当本机为 slave 服务时，设置 master 服务的 IP 地址及端口，在 Redis 启动时，它会自动从 master 进行数据同步</td></tr><tr><td>14</td><td><code>masterauth &lt;master-password&gt;</code></td><td>当 master 服务设置了密码保护时，slav 服务连接 master 的密码</td></tr><tr><td>15</td><td><code>requirepass foobared</code></td><td>设置 Redis 连接密码，如果配置了连接密码，客户端在连接 Redis 时需要通过 AUTH <password>命令提供密码，默认关闭</password></td></tr><tr><td>16</td><td><code>maxclients 128</code></td><td>设置同一时间最大客户端连接数，默认无限制，Redis 可以同时打开的客户端连接数为 Redis 进程可以打开的最大文件描述符数，如果设置 maxclients 0，表示不作限制。当客户端连接数到达限制时，Redis 会关闭新的连接并向客户端返回 max number of clients reached 错误信息</td></tr><tr><td>17</td><td><code>maxmemory &lt;bytes&gt;</code></td><td>指定 Redis 最大内存限制，Redis 在启动时会把数据加载到内存中，达到最大内存后，Redis 会先尝试清除已到期或即将到期的 Key，当此方法处理 后，仍然到达最大内存设置，将无法再进行写入操作，但仍然可以进行读取操作。Redis 新的 vm 机制，会把 Key 存放内存，Value 会存放在 swap 区</td></tr><tr><td>18</td><td><code>appendonly no</code></td><td>指定是否在每次更新操作后进行日志记录，Redis 在默认情况下是异步的把数据写入磁盘，如果不开启，可能会在断电时导致一段时间内的数据丢失。因为 redis 本身同步数据文件是按上面 save 条件来同步的，所以有的数据会在一段时间内只存在于内存中。默认为 no</td></tr><tr><td>19</td><td><code>appendfilename appendonly.aof</code></td><td>指定更新日志文件名，默认为 appendonly.aof</td></tr><tr><td>20</td><td><code>appendfsync everysec</code></td><td>指定更新日志条件，共有 3 个可选值：<br>no：表示等操作系统进行数据缓存同步到磁盘（快）<br>always：表示每次更新操作后手动调用 fsync() 将数据写到磁盘（慢，安全）<br>everysec：表示每秒同步一次（折中，默认值）<br></td></tr><tr><td>21</td><td><code>vm-enabled no</code></td><td>指定是否启用虚拟内存机制，默认值为 no，简单的介绍一下，VM 机制将数据分页存放，由 Redis 将浏览量较少的页即冷数据 swap 到磁盘上，浏览多的页面由磁盘自动换出到内存中（在后面的文章我会仔细分析 Redis 的 VM 机制）</td></tr><tr><td>22</td><td><code>vm-swap-file /tmp/redis.swap</code></td><td>虚拟内存文件路径，默认值为 /tmp/redis.swap，不可多个 Redis 实例共享</td></tr><tr><td>23</td><td><code>vm-max-memory 0</code></td><td>将所有大于 vm-max-memory 的数据存入虚拟内存，无论 vm-max-memory 设置多小，所有索引数据都是内存存储的(Redis 的索引数据 就是 keys)，也就是说，当 vm-max-memory 设置为 0 的时候，其实是所有 value 都存在于磁盘。默认值为 0</td></tr><tr><td>24</td><td><code>vm-page-size 32</code></td><td>Redis swap 文件分成了很多的 page，一个对象可以保存在多个 page 上面，但一个 page 上不能被多个对象共享，vm-page-size 是要根据存储的 数据大小来设定的，作者建议如果存储很多小对象，page 大小最好设置为 32 或者 64bytes；如果存储很大大对象，则可以使用更大的 page，如果不确定，就使用默认值</td></tr><tr><td>25</td><td><code>vm-pages 134217728</code></td><td>设置 swap 文件中的 page 数量，由于页表（一种表示页面空闲或使用的 bitmap）是在放在内存中的，，在磁盘上每 8 个 pages 将消耗 1byte 的内存。</td></tr><tr><td>26</td><td><code>vm-max-threads 4</code></td><td>设置连接swap文件的线程数,最好不要超过机器的核数,如果设置为0,那么所有对swap文件的操作都是串行的，可能会造成比较长时间的延迟。默认值为4</td></tr><tr><td>27</td><td><code>glueoutputbuf yes</code></td><td>设置在向客户端应答时，是否把较小的包合并为一个包发送，默认为开启</td></tr><tr><td>28</td><td><code>hash-max-zipmap-entries 64</code><br><code>hash-max-zipmap-value 512</code></td><td>指定在超过一定的数量或者最大的元素超过某一临界值时，采用一种特殊的哈希算法</td></tr><tr><td>29</td><td><code>activerehashing yes</code></td><td>指定是否激活重置哈希，默认为开启（后面在介绍 Redis 的哈希算法时具体介绍）</td></tr><tr><td>30</td><td><code>include /path/to/local.conf</code></td><td>指定包含其它的配置文件，可以在同一主机上多个Redis实例之间使用同一份配置文件，而同时各个实例又拥有自己的特定配置文件</td></tr></tbody></table>

## 持久化值RDB

### RDB是什么：

*   在指定的时间间隔内将内存中的数据集快照写入磁盘，也就是行话讲的Snapshot快照，它恢复时是将快照文件直接读到内存里
*   Redis会单独创建（fork）一个子进程来进行持久化，会先将数据写入到 一个临时文件中，待持久化过程都结束了，再用这个临时文件替换上次持久化好的文件。 整个过程中，主进程是不进行任何IO操作的，这就确保了极高的性能。如果需要进行大规模数据的恢复，且对于数据恢复的完整性不是非常敏感，那RDB方式要比AOF方式更加的高效。RDB的缺点是最后一次持久化后的数据可能丢失。

```
Fork

Fork的作用是复制一个与当前进程一样的进程。新进程的所有数据（变量、环境变量、程序计数器等） 数值都和原进程一致，但是是一个全新的进程，并作为原进程的子进程
```

*   rdb 保存的是dump.rdb文件
*   相关配置在配置文件的位置 - 在redis.conf搜寻`### SNAPSHOTTING ###`

### 如何触发RDB快照

*   配置文件中默认的快照配置
    
    ```
    dbfilename dump.rdb
    ```
    
    *   冷拷贝后重新使用
        *   可以cp dump.rdb dump\_new.rdb
*   命令save或者是bgsave
    
    *   Save：save时只管保存，其它不管，全部阻塞
    *   BGSAVE：Redis会在后台异步进行快照操作， 快照同时还可以响应客户端请求。可以通过lastsave 命令获取最后一次成功执行快照的时间
*   执行flushall命令，也会产生dump.rdb文件，但里面是空的，无意义
    

### 如何恢复

*   将备份文件 (dump.rdb) 移动到 redis 安装目录并启动服务即可
*   `CONFIG GET dir`获取目录

### 优势与劣势

*   优势
    *   适合大规模的数据恢复
    *   对数据完整性和一致性要求不高
*   劣势
    *   在一定间隔时间做一次备份，所以如果redis意外down掉的话，就 会丢失最后一次快照后的所有修改
    *   Fork的时候，内存中的数据被克隆了一份，大致2倍的膨胀性需要考虑

### 如何停止

动态所有停止RDB保存规则的方法：`redis-cli config set save ""`

### 小结

![img](https://gitee.com/jallenkwong/LearnRedis/raw/master/image/21.png)

*   RDB是一个非常紧凑的文件。
*   RDB在保存RDB文件时父进程唯一需要做的就是fork出一个子进程，接下来的工作全部由子进程来做，父进程不需要再做其他I0操作，所以RDB持久化方式可以最大化redis的性能。
*   与AOF相比，在恢复大的数据集的时候，RDB方式会更快一一些。
*   数据丢失风险大。
*   RDB需要经常fork子进程来保存数据集到硬盘上，当数据集比较大的时候fork的过程是非常耗时的吗，可能会导致Redis在一些毫秒级不能回应客户端请求。
