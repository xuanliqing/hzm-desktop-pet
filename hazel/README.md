# 灰泽满完整 Live2D 网页模型与分层源文件

> [!WARNING]
> **严禁商用 · 侵权即删声明**：本目录下的角色模型、分层贴图与相关素材仅供非商业学习交流与同人技术演示，**严禁任何形式的商业用途、付费售卖、二改牟利或冒充角色本人**。原角色形象与相关权益均归相应权利人所有；**如涉及侵权或有任何异议，请提交 Issue 或联系维护者，确认后将第一时间彻底删除。**

## 目录说明

- `haizawa_mitsuru_live2d.html`：已打包的单文件完整网页模型，用现代桌面浏览器双击即可离线预览（含 25 组表情、10 组动作、三款发型、发束物理、光学眼镜与伴唱话筒挂件）。
- `ui/`：完整 Live2D 模型分层贴图（`layers/`、`hd/`）、参数与清单（`manifest.json`、`fringe.json`）及全部渲染/物理/交互源代码（`.js` / `.css` / `.html`）。
- `build_ui.py`：由 `ui/` 重新打包生成 `haizawa_mitsuru_live2d.html` 的构建脚本。
- `build_desktop.py`：由 `ui/` 生成桌面透明窗口资源（`portrait.html` / `portrait.js`）的构建脚本。

## Windows 构建

普通用户直接下载 [Windows 整合包](https://github.com/543nopanda/hzm-desktop-pet/releases)，参阅[完整操作](../README.md)。开发者在仓库根目录用 Python 3.11 和 Node.js/npm 运行以下命令。

~~~powershell
py -3.11 hazel/build_ui.py
py -3.11 hazel/build_desktop.py
npm --prefix hazel/desktop ci
npm --prefix hazel/desktop run install-runtime
npm --prefix hazel/desktop start
~~~

这套桌宠连接本机 8767。构建只生成网页和桌宠资源，启动聊天用根目录的 02-Chat.cmd。源代码根目录的 desktop 是独立校准示例。

打包前先审查 Git 跟踪清单，使用干净的 Electron 45.8.2 Windows x64 解压目录。从 Git 工作副本运行以下命令，目标 ZIP 须不存在。省略最后的参数可在首次设置语音时再下载两份权重。

~~~powershell
py -3.11 package_windows.py --electron local/electron --out hzm-desktop-pet-v1.3.10-win64.zip --with-weights
~~~

按 F2 打开「桌面 → 微调大小」可设置 60% 到 200% 的缩放。测试时请区分 Windows 的显示缩放与角色自身的大小。完成上面的桌面构建和依赖安装后，可在仓库根目录测试 125% 显示缩放下的连续拖动、输入框、画布和控制台。

~~~powershell
node --test tests/desktop.cjs tests/window-layout.cjs
& .\hazel\desktop\node_modules\electron\dist\electron.exe tests/drag-native.cjs --self-test --force-device-scale-factor=1.25
~~~

## 头部运动检查

本分支 v1.3.10 在已有分层模型上用代码绘制鬓发、细发和侧卷发。直接打开[单文件网页](haizawa_mitsuru_live2d.html)可试用。桌宠加载的是构建生成的 `portrait.js`，只更新网页不会改变已安装的桌宠。使用已解压的 v1.3.0 至 v1.3.9 Windows 包时，退出桌宠，备份原包里的 `resources/app/portrait.js`，再用本分支构建的 `hazel/desktop/portrait.js` 替换即可。这样只更新模型，保留原配置、记忆、语音环境和原包的版本标识。

1. 用樱桃短发、常规风纪表情。水平转向画面右侧，观察耳后长发从后脑边缘露出，再快速转向左侧，检查发梢是否平稳收回。切换到半身取景，比较站直、前倾和低头时下巴与衣领的间距。
2. 切到脸部特写，试左右转头、侧倾小憩和前倾。用银白下半框检查镜片与眼睛是否一起转动。切换到长发和双马尾各试一次。
3. 选「樱桃短发」左右换向，观察刘海的外沿和眉心碎发如何掠过远侧眼睛。切到半身，确认鬓发从樱桃前方经过，卷发上端贴着系带，发尖在肩前回摆。分层面板可开关侧马尾和薄荷色挑染。若 PSD 覆盖了 `tail-*`、`curl-east` 或 `nape-tie`，整束沿用原螺旋的发片坐标。
4. 检查画面左侧的深色内层是否位于浅色发束后方。PSD 覆盖 `hem-west`、`side-tip-west`、`bob-west` 或 `temple-wing-west` 时，保留该组原发片。网格检查视图仍展示原始发片。
5. 网页地址末尾加 `?renderer=canvas` 可检查 Canvas 2D 后备渲染。樱桃发饰旁不应出现悬空的第二束后发。
6. 半身取景下快速左右换向，低头、回正并保持静止。确认上卷贴着系带，沿外侧的细发不被肩前折弯牵走，停头后发尖短暂回摆再静止。运行 `node tests/head-pose.cjs` 可复测系带连接、细丝独立运动和三种帧率下的收束。
7. 选无帽、无猫耳的樱桃短发，核对发顶两侧到耳边的过渡。保持头部角度不变，轻移身体或开启呼吸，观察外侧细丝与下层发束的相对位移。所有输入停止后，发丝应逐渐静止。再戴上帽子和猫耳，检查贴合位置仍与原来一致。
8. 侧转时检查樱桃旁的短发和长发，长发应沿脸颊向内弯，短发的根部不应露出空隙。低头时观察银色长发从发饰前方经过，上卷和肩前发束的明暗应分别移动。关掉薄荷色挑染，确认银色主束仍然连续。自定义 PSD 覆盖 `temple-east` 或 `temple-tip-east` 后，贴脸长发使用原发片。
9. 特写下向左右转到最大角度，检查下巴两侧是否顺着脸颊收起，远侧的眼尾能否在刘海下露出。保持侧转，低头到底再抬起。耳后的银灰外层应延伸到暗色内层外侧，樱桃外的细发应在抬头后稍迟归位。停住后再反向转头，检查眼睛、耳朵与贴脸发束交界处有无跳动。
10. 在特写下转向画面左侧并停住。樱桃一侧的下颌从耳垂下方开始向下巴收拢，薄荷色鬓发下面应留出一段连续的浅色皮肤。看另一侧眼尾，耳廓只露出窄边，向下过渡到弧形的脸颊。保持侧转，眨眼、抬头、再低头，检查鬓发、耳廓与下颌的交界处。转向画面右侧复测，注意两边发型不对称。

在仓库根目录运行 `node tests/head-pose.cjs`。它检查灰泽满的脸部和后脑网格、两侧下颌不同高度的宽度变化、远侧耳廓露出的宽度、耳后发梢换向、下巴与领口间距、五官轨迹、眼睑闭合、刘海遮挡、镜桥连接、近景裁切、鼠标回正和 Canvas 2D 后发位置。它和 `tests/geometry.cjs` 的校准人偶测试相互独立。

## 桌宠唱歌

桌宠与网页共用 `ui/vocal-gate.js` 的本地歌声检测。没有配套干声曲线时，以 40 毫秒为间隔读取中置和侧向频谱。检测器使用连续六帧的频谱统计量和十个隐藏单元，校准用的是本机对照曲目与合成信号。包内仅有通用数值系数，不含校准音频。暂停、拖动及切歌时重置检测，聊天语音仍使用独立的口型逻辑。

在 F2 的「唱歌」页或右键菜单里打开歌单，也可输入 `/唱歌` 或 `/点歌`。支持多选导入，固定歌单和干声曲线按[本地歌单说明](../docs/music.md)准备。唱歌与语音回复可独立使用。控制台收起后，透明窗口继续播放和驱动口型。

构建后在仓库根目录运行。最后一条命令在隐藏窗口里用临时合成的单声道测试音验证导入、实时口型、切歌、错误恢复与聊天，播放全程静音。

~~~powershell
npm --prefix hazel/desktop start -- --sing
node --test tests/music-library.cjs tests/singer.cjs
& .\hazel\desktop\node_modules\electron\dist\electron.exe tests/singing-native.cjs --self-test --mute-audio
~~~

## 聊天窗口

保留角色下方的快捷输入。点气泡、右键选「聊天记录」或在人物窗口按 F4，可打开独立窗口。网页点「对话 → 聊天记录」。两边用同一组 `desktop/chat.html`、`chat.css`、`chat.js`。小满的头像取自原版短发模型。用户默认头像为 `desktop/lvdong.webp`，桌宠读取原动图，单文件网页内嵌一份。`ui/hd/jelly.png` 仅用于衣服上的挂件。两端的笑脸菜单都可以插入 😅「流汗黄豆」。裁切后的个人头像只交给本机存储。聊天接入与隐私说明见[主说明](../README.md#文字对话)。

~~~powershell
py -3.11 hazel/build_ui.py --chat
py -3.11 hazel/build_ui.py --chat --check
py -3.11 hazel/build_desktop.py
py -3.11 hazel/build_desktop.py --check
py -3.11 -B -m unittest discover -s tests -p test_conversation.py
node --test tests/studio-history.cjs tests/chat-history.cjs
~~~

双击 `hazel/preview/Hazel-chat.html` 可直接打开聊天窗口。浏览器按地址或文件路径缓存最近最多 200 轮完整问答和草稿。用同一份 `02-Chat.cmd` 启动的[本机网页](http://127.0.0.1:8767/#chat)与桌宠共享记录。关闭本机服务后，桌宠可以只读浏览该目录里已有的默认账号记录。模型仍用原来的上下文长度。

## 奶油白裙

桌宠按 F2 在「装扮 → 服装」里切换，也可右键人物选「服装」。网页可在「演出 → 造型」换装，或加 `?outfit=cream&view=full`。穿白裙后可选「裙摆」和「全身」镜头，换回制服时远镜头会自动回到半身。发型、帽子、眼镜及暂停的动作进度独立保留。

衣服使用官设 1.5 的衣装和四肢贴图，头发和脸仍由原模型驱动。领结、手臂与裙摆随动作摆动，鞋底固定。运行 `py -3.11 hazel/build_ui.py --cream` 生成试穿页，用 `node tests/cream-geometry.cjs` 检查衣装网格和镜头。

## 试戴帽子

在仓库根目录执行以下命令。离线页面只需要 Python 和浏览器。

~~~powershell
py -3.11 hazel/build_ui.py --fitting
py -3.11 hazel/build_ui.py --fitting --check
~~~

打开 `hazel/preview/Hazel-fitting.html`，默认原版短发戴浣熊贝雷帽。通常会循环播放「转头与回摆」，系统启用减少动态效果时可手动播放。可在「演出 → 造型」暂停比较三种发型。用网址参数 `?hat=none`、`?hat=beret` 或 `?hat=raccoon` 指定帽型。普通入口仍默认不戴帽。透明舞台和控制页需使用同一版。

已完成上面的 Windows 构建后，可在根目录单独启动试装桌宠。试装入口打开「装扮」，发型、帽子、窗口位置和缩放单独保存。F2 可再次打开控制台。

~~~powershell
node tests/hat-geometry.cjs
& .\hazel\desktop\node_modules\electron\dist\electron.exe .\hazel\desktop --fitting --controls
~~~

两款帽子和猫耳互斥，可搭配眼镜、发夹。用「不戴帽」恢复原发顶。浣熊头贴图 `ui/wear/raccoon.png` 由用户提供的动物照片参考生成，再按角色画风绘制。浣熊帽身、环尾和夜蓝贝雷帽在 `ui/` 内用曲线和网格绘制。构建时将素材内嵌到离线页面和桌宠，无需联网获取图片。
