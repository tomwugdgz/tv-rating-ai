import type { TVChannel, Program, RegionRating, SentimentSnapshot, DataBundle } from './types';

// 频道数据 - CCTV + 主流卫视 + 地方台
export const CHANNELS: TVChannel[] = [
  { id: 'cctv1', name: 'CCTV-1 综合', logo: 'CCTV1', category: 'CCTV', liveRating: 1.82, share: 11.4 },
  { id: 'cctv2', name: 'CCTV-2 财经', logo: 'CCTV2', category: 'CCTV', liveRating: 0.62, share: 3.8 },
  { id: 'cctv3', name: 'CCTV-3 综艺', logo: 'CCTV3', category: 'Variety', liveRating: 0.71, share: 4.2 },
  { id: 'cctv4', name: 'CCTV-4 中文国际', logo: 'CCTV4', category: 'CCTV', liveRating: 0.42, share: 2.6 },
  { id: 'cctv5', name: 'CCTV-5 体育', logo: 'CCTV5', category: 'CCTV', liveRating: 0.95, share: 5.7 },
  { id: 'cctv6', name: 'CCTV-6 电影', logo: 'CCTV6', category: 'Drama', liveRating: 0.55, share: 3.4 },
  { id: 'cctv8', name: 'CCTV-8 电视剧', logo: 'CCTV8', category: 'Drama', liveRating: 0.83, share: 5.0 },
  { id: 'cctv9', name: 'CCTV-9 纪录', logo: 'CCTV9', category: 'CCTV', liveRating: 0.31, share: 1.9 },
  { id: 'cctv10', name: 'CCTV-10 科教', logo: 'CCTV10', category: 'CCTV', liveRating: 0.22, share: 1.3 },
  { id: 'cctv11', name: 'CCTV-11 戏曲', logo: 'CCTV11', category: 'CCTV', liveRating: 0.12, share: 0.7 },
  { id: 'cctv12', name: 'CCTV-12 社会与法', logo: 'CCTV12', category: 'CCTV', liveRating: 0.28, share: 1.7 },
  { id: 'cctv13', name: 'CCTV-13 新闻', logo: 'CCTV13', category: 'CCTV', liveRating: 1.12, share: 6.8 },
  { id: 'cctv14', name: 'CCTV-14 少儿', logo: 'CCTV14', category: 'CCTV', liveRating: 0.34, share: 2.0 },
  { id: 'cctv15', name: 'CCTV-15 音乐', logo: 'CCTV15', category: 'CCTV', liveRating: 0.18, share: 1.1 },
  { id: 'hunan', name: '湖南卫视', logo: 'HN', category: 'Satellite', liveRating: 0.92, share: 5.6 },
  { id: 'zhejiang', name: '浙江卫视', logo: 'ZJ', category: 'Satellite', liveRating: 0.78, share: 4.7 },
  { id: 'jiangsu', name: '江苏卫视', logo: 'JS', category: 'Satellite', liveRating: 0.71, share: 4.3 },
  { id: 'dongfang', name: '东方卫视', logo: 'DF', category: 'Satellite', liveRating: 0.66, share: 4.0 },
  { id: 'beijing', name: '北京卫视', logo: 'BJ', category: 'Satellite', liveRating: 0.58, share: 3.5 },
  { id: 'shandong', name: '山东卫视', logo: 'SD', category: 'Satellite', liveRating: 0.45, share: 2.7 },
  { id: 'anhui', name: '安徽卫视', logo: 'AH', category: 'Satellite', liveRating: 0.38, share: 2.3 },
  { id: 'guangdong', name: '广东卫视', logo: 'GD', category: 'Satellite', liveRating: 0.42, share: 2.5 },
  { id: 'shenzhen', name: '深圳卫视', logo: 'SZ', category: 'Satellite', liveRating: 0.35, share: 2.1 },
  { id: 'hubei', name: '湖北卫视', logo: 'HB', category: 'Satellite', liveRating: 0.32, share: 1.9 },
  { id: 'sichuan', name: '四川卫视', logo: 'SC', category: 'Satellite', liveRating: 0.29, share: 1.7 },
  { id: 'tianjin', name: '天津卫视', logo: 'TJ', category: 'Satellite', liveRating: 0.26, share: 1.5 },
  { id: 'liaoning', name: '辽宁卫视', logo: 'LN', category: 'Satellite', liveRating: 0.24, share: 1.4 },
  { id: 'heilongjiang', name: '黑龙江卫视', logo: 'HLJ', category: 'Satellite', liveRating: 0.21, share: 1.2 },
  { id: 'jilin', name: '吉林卫视', logo: 'JL', category: 'Satellite', liveRating: 0.19, share: 1.1 },
  { id: 'henan', name: '河南卫视', logo: 'HEN', category: 'Satellite', liveRating: 0.27, share: 1.6 },
  { id: 'shanghai-local', name: '上海新闻综合', logo: 'SH', category: 'Local', liveRating: 0.18, share: 1.0 },
  { id: 'guangzhou-local', name: '广州综合', logo: 'GZ', category: 'Local', liveRating: 0.14, share: 0.8 },
  { id: 'chongqing-local', name: '重庆卫视', logo: 'CQ', category: 'Local', liveRating: 0.22, share: 1.3 },
  { id: 'suzhou-local', name: '苏州生活资讯', logo: 'SZ2', category: 'Local', liveRating: 0.09, share: 0.5 },
];

// 节目数据 - 当日排播
export const PROGRAMS: Program[] = [
  // CCTV1
  { id: 'p001', channelId: 'cctv1', title: '新闻联播', startTime: '19:00', endTime: '19:30', genre: '新闻', rating: 4.82 },
  { id: 'p002', channelId: 'cctv1', title: '焦点访谈', startTime: '19:38', endTime: '20:00', genre: '新闻', rating: 2.41 },
  { id: 'p003', channelId: 'cctv1', title: '今日说法', startTime: '12:38', endTime: '13:30', genre: '法治', rating: 1.62 },
  { id: 'p004', channelId: 'cctv1', title: '等着我', startTime: '21:08', endTime: '22:00', genre: '公益', rating: 1.18 },
  // CCTV3
  { id: 'p005', channelId: 'cctv3', title: '回声嘹亮', startTime: '19:30', endTime: '21:00', genre: '综艺', rating: 0.92 },
  { id: 'p006', channelId: 'cctv3', title: '黄金100秒', startTime: '21:20', endTime: '23:00', genre: '综艺', rating: 0.71 },
  // CCTV5
  { id: 'p007', channelId: 'cctv5', title: 'NBA季后赛直播', startTime: '20:00', endTime: '22:30', genre: '体育', rating: 1.42 },
  { id: 'p008', channelId: 'cctv5', title: '天下足球', startTime: '19:30', endTime: '21:00', genre: '体育', rating: 0.95 },
  // CCTV8
  { id: 'p009', channelId: 'cctv8', title: '庆余年第二季', startTime: '19:30', endTime: '21:30', genre: '古装剧', rating: 2.18 },
  { id: 'p010', channelId: 'cctv8', title: '琅琊榜', startTime: '22:00', endTime: '23:50', genre: '古装剧', rating: 1.21 },
  // CCTV13
  { id: 'p011', channelId: 'cctv13', title: '新闻直播间', startTime: '10:00', endTime: '11:00', genre: '新闻', rating: 0.85 },
  { id: 'p012', channelId: 'cctv13', title: '东方时空', startTime: '20:00', endTime: '21:00', genre: '新闻', rating: 1.08 },
  // 湖南卫视
  { id: 'p013', channelId: 'hunan', title: '歌手2024', startTime: '20:10', endTime: '22:00', genre: '音乐竞技', rating: 1.82 },
  { id: 'p014', channelId: 'hunan', title: '向往的生活', startTime: '22:00', endTime: '23:30', genre: '生活慢综艺', rating: 1.05 },
  { id: 'p015', channelId: 'hunan', title: '天天向上', startTime: '19:30', endTime: '21:00', genre: '综艺', rating: 0.82 },
  // 浙江卫视
  { id: 'p016', channelId: 'zhejiang', title: '中国好声音', startTime: '20:20', endTime: '22:30', genre: '音乐选秀', rating: 1.45 },
  { id: 'p017', channelId: 'zhejiang', title: '奔跑吧兄弟', startTime: '19:30', endTime: '21:10', genre: '户外真人秀', rating: 1.12 },
  { id: 'p018', channelId: 'zhejiang', title: '王牌对王牌', startTime: '21:20', endTime: '23:00', genre: '棚内综艺', rating: 1.08 },
  // 江苏卫视
  { id: 'p019', channelId: 'jiangsu', title: '非诚勿扰', startTime: '20:10', endTime: '21:50', genre: '相亲', rating: 0.95 },
  { id: 'p020', channelId: 'jiangsu', title: '最强大脑', startTime: '21:50', endTime: '23:30', genre: '益智', rating: 0.72 },
  { id: 'p021', channelId: 'jiangsu', title: '一站到底', startTime: '19:30', endTime: '20:10', genre: '益智', rating: 0.58 },
  // 东方卫视
  { id: 'p022', channelId: 'dongfang', title: '欢乐喜剧人', startTime: '20:30', endTime: '22:00', genre: '喜剧', rating: 0.82 },
  { id: 'p023', channelId: 'dongfang', title: '极限挑战', startTime: '19:30', endTime: '21:10', genre: '户外真人秀', rating: 0.78 },
  { id: 'p024', channelId: 'dongfang', title: '我们的歌', startTime: '22:00', endTime: '23:30', genre: '音乐', rating: 0.55 },
  // 北京卫视
  { id: 'p025', channelId: 'beijing', title: '跨界歌王', startTime: '20:20', endTime: '22:00', genre: '音乐', rating: 0.62 },
  { id: 'p026', channelId: 'beijing', title: '养生堂', startTime: '19:30', endTime: '20:30', genre: '健康', rating: 0.48 },
  // 山东卫视
  { id: 'p027', channelId: 'shandong', title: '国学小名士', startTime: '20:00', endTime: '21:30', genre: '文化', rating: 0.31 },
  { id: 'p028', channelId: 'shandong', title: '我是大明星', startTime: '19:30', endTime: '21:00', genre: '选秀', rating: 0.28 },
  // 安徽卫视
  { id: 'p029', channelId: 'anhui', title: '超级新闻场', startTime: '18:30', endTime: '19:30', genre: '新闻', rating: 0.42 },
  { id: 'p030', channelId: 'anhui', title: '男生女生向前冲', startTime: '19:30', endTime: '21:00', genre: '真人秀', rating: 0.35 },
  // 广东卫视
  { id: 'p031', channelId: 'guangdong', title: '财经郎眼', startTime: '22:00', endTime: '23:00', genre: '财经', rating: 0.31 },
  { id: 'p032', channelId: 'guangdong', title: '流淌的歌声', startTime: '20:00', endTime: '21:30', genre: '音乐', rating: 0.28 },
  // 深圳卫视
  { id: 'p033', channelId: 'shenzhen', title: '饭没了秀', startTime: '18:30', endTime: '19:30', genre: '亲子', rating: 0.22 },
  { id: 'p034', channelId: 'shenzhen', title: '深视新闻', startTime: '19:30', endTime: '20:00', genre: '新闻', rating: 0.18 },
  // CCTV6
  { id: 'p035', channelId: 'cctv6', title: '中国电影报道', startTime: '20:00', endTime: '21:00', genre: '影视', rating: 0.55 },
  { id: 'p036', channelId: 'cctv6', title: '光影星播客', startTime: '21:00', endTime: '22:00', genre: '影视', rating: 0.42 },
  // CCTV2
  { id: 'p037', channelId: 'cctv2', title: '经济半小时', startTime: '21:30', endTime: '22:00', genre: '财经', rating: 0.62 },
  { id: 'p038', channelId: 'cctv2', title: '对话', startTime: '22:00', endTime: '23:00', genre: '财经', rating: 0.48 },
  // 湖北卫视
  { id: 'p039', channelId: 'hubei', title: '大揭秘', startTime: '21:30', endTime: '22:30', genre: '纪实', rating: 0.31 },
  { id: 'p040', channelId: 'hubei', title: '新闻深一度', startTime: '19:30', endTime: '20:00', genre: '新闻', rating: 0.22 },
  // 四川卫视
  { id: 'p041', channelId: 'sichuan', title: '四川新闻联播', startTime: '19:35', endTime: '20:00', genre: '新闻', rating: 0.21 },
  { id: 'p042', channelId: 'sichuan', title: '中国好诗词', startTime: '20:00', endTime: '21:30', genre: '文化', rating: 0.18 },
  // CCTV4
  { id: 'p043', channelId: 'cctv4', title: '中国新闻', startTime: '20:00', endTime: '21:00', genre: '新闻', rating: 0.42 },
  { id: 'p044', channelId: 'cctv4', title: '海峡两岸', startTime: '21:30', endTime: '22:30', genre: '时政', rating: 0.35 },
  // CCTV9
  { id: 'p045', channelId: 'cctv9', title: '航拍中国', startTime: '20:00', endTime: '21:00', genre: '纪录片', rating: 0.48 },
  { id: 'p046', channelId: 'cctv9', title: '如果国宝会说话', startTime: '22:00', endTime: '22:30', genre: '纪录片', rating: 0.31 },
  // CCTV14
  { id: 'p047', channelId: 'cctv14', title: '大风车', startTime: '18:00', endTime: '19:00', genre: '少儿', rating: 0.34 },
  { id: 'p048', channelId: 'cctv14', title: '智慧树', startTime: '19:00', endTime: '20:00', genre: '少儿', rating: 0.28 },
  // 上海新闻综合
  { id: 'p049', channelId: 'shanghai-local', title: '新闻坊', startTime: '19:00', endTime: '19:30', genre: '新闻', rating: 0.22 },
  { id: 'p050', channelId: 'shanghai-local', title: '新闻夜线', startTime: '22:30', endTime: '23:00', genre: '新闻', rating: 0.18 },
  // 河南卫视
  { id: 'p051', channelId: 'henan', title: '梨园春', startTime: '19:30', endTime: '21:30', genre: '戏曲', rating: 0.42 },
  { id: 'p052', channelId: 'henan', title: '武林风', startTime: '21:30', endTime: '23:00', genre: '体育', rating: 0.28 },
  // 黑龙江卫视
  { id: 'p053', channelId: 'heilongjiang', title: '新闻夜航', startTime: '18:55', endTime: '19:55', genre: '新闻', rating: 0.18 },
  // 重庆卫视
  { id: 'p054', channelId: 'chongqing-local', title: '天天630', startTime: '18:30', endTime: '19:30', genre: '民生', rating: 0.31 },
  // 经典剧集
  { id: 'p055', channelId: 'cctv8', title: '甄嬛传', startTime: '13:00', endTime: '15:30', genre: '古装剧', rating: 0.92 },
  { id: 'p056', channelId: 'cctv8', title: '还珠格格', startTime: '15:30', endTime: '18:00', genre: '古装剧', rating: 0.85 },
];

// 地区收视 - 全国 22 个省级行政区
export const REGIONS: RegionRating[] = [
  { region: '华北', province: '北京', rating: 1.42, topChannel: 'cctv1' },
  { region: '华北', province: '天津', rating: 1.18, topChannel: 'cctv1' },
  { region: '华北', province: '河北', rating: 0.95, topChannel: 'cctv1' },
  { region: '华北', province: '山西', rating: 0.88, topChannel: 'cctv1' },
  { region: '华北', province: '内蒙古', rating: 0.72, topChannel: 'cctv1' },
  { region: '东北', province: '辽宁', rating: 1.05, topChannel: 'dongfang' },
  { region: '东北', province: '吉林', rating: 0.92, topChannel: 'cctv1' },
  { region: '东北', province: '黑龙江', rating: 0.85, topChannel: 'cctv1' },
  { region: '华东', province: '上海', rating: 1.52, topChannel: 'dongfang' },
  { region: '华东', province: '江苏', rating: 1.28, topChannel: 'jiangsu' },
  { region: '华东', province: '浙江', rating: 1.21, topChannel: 'zhejiang' },
  { region: '华东', province: '安徽', rating: 0.95, topChannel: 'anhui' },
  { region: '华东', province: '福建', rating: 0.88, topChannel: 'cctv1' },
  { region: '华东', province: '江西', rating: 0.82, topChannel: 'cctv1' },
  { region: '华东', province: '山东', rating: 1.12, topChannel: 'shandong' },
  { region: '华中', province: '河南', rating: 1.05, topChannel: 'henan' },
  { region: '华中', province: '湖北', rating: 0.95, topChannel: 'hubei' },
  { region: '华中', province: '湖南', rating: 1.18, topChannel: 'hunan' },
  { region: '华南', province: '广东', rating: 1.32, topChannel: 'guangdong' },
  { region: '华南', province: '广西', rating: 0.78, topChannel: 'cctv1' },
  { region: '华南', province: '海南', rating: 0.62, topChannel: 'cctv1' },
  { region: '西南', province: '四川', rating: 1.08, topChannel: 'sichuan' },
  { region: '西南', province: '重庆', rating: 0.98, topChannel: 'chongqing-local' },
  { region: '西南', province: '贵州', rating: 0.72, topChannel: 'cctv1' },
  { region: '西南', province: '云南', rating: 0.68, topChannel: 'cctv1' },
  { region: '西北', province: '陕西', rating: 0.88, topChannel: 'cctv1' },
  { region: '西北', province: '甘肃', rating: 0.62, topChannel: 'cctv1' },
  { region: '西北', province: '新疆', rating: 0.55, topChannel: 'cctv1' },
];

// 舆情快照 - 4 个热点节目 × 3 个平台
export const SENTIMENT: SentimentSnapshot[] = [
  { topic: '庆余年第二季', platform: 'weibo', positive: 0.78, neutral: 0.15, negative: 0.07, mentions: 482000 },
  { topic: '庆余年第二季', platform: 'douyin', positive: 0.82, neutral: 0.12, negative: 0.06, mentions: 612000 },
  { topic: '庆余年第二季', platform: 'xiaohongshu', positive: 0.85, neutral: 0.10, negative: 0.05, mentions: 142000 },
  { topic: '歌手2024', platform: 'weibo', positive: 0.71, neutral: 0.18, negative: 0.11, mentions: 358000 },
  { topic: '歌手2024', platform: 'douyin', positive: 0.74, neutral: 0.16, negative: 0.10, mentions: 524000 },
  { topic: '歌手2024', platform: 'xiaohongshu', positive: 0.69, neutral: 0.22, negative: 0.09, mentions: 88000 },
  { topic: '中国好声音', platform: 'weibo', positive: 0.52, neutral: 0.28, negative: 0.20, mentions: 215000 },
  { topic: '中国好声音', platform: 'douyin', positive: 0.48, neutral: 0.32, negative: 0.20, mentions: 312000 },
  { topic: '中国好声音', platform: 'xiaohongshu', positive: 0.45, neutral: 0.38, negative: 0.17, mentions: 52000 },
  { topic: '奔跑吧兄弟', platform: 'weibo', positive: 0.65, neutral: 0.25, negative: 0.10, mentions: 188000 },
  { topic: '奔跑吧兄弟', platform: 'douyin', positive: 0.72, neutral: 0.20, negative: 0.08, mentions: 256000 },
  { topic: '奔跑吧兄弟', platform: 'xiaohongshu', positive: 0.62, neutral: 0.30, negative: 0.08, mentions: 41000 },
  { topic: '向往的生活', platform: 'weibo', positive: 0.81, neutral: 0.14, negative: 0.05, mentions: 142000 },
  { topic: '向往的生活', platform: 'douyin', positive: 0.79, neutral: 0.16, negative: 0.05, mentions: 198000 },
  { topic: '向往的生活', platform: 'xiaohongshu', positive: 0.86, neutral: 0.11, negative: 0.03, mentions: 38000 },
];

// 主题关键词词云
export const KEYWORDS: { text: string; weight: number }[] = [
  { text: '庆余年', weight: 96 },
  { text: '张若昀', weight: 84 },
  { text: '古装剧', weight: 78 },
  { text: '猫腻', weight: 65 },
  { text: '口碑爆棚', weight: 72 },
  { text: '歌手', weight: 88 },
  { text: '那英', weight: 70 },
  { text: '凡西亚', weight: 60 },
  { text: 'live', weight: 55 },
  { text: '中国好声音', weight: 76 },
  { text: '李荣浩', weight: 58 },
  { text: '导师', weight: 50 },
  { text: '回锅肉争议', weight: 65 },
  { text: '奔跑吧', weight: 82 },
  { text: '李晨', weight: 56 },
  { text: '杨颖', weight: 48 },
  { text: '向往的生活', weight: 88 },
  { text: '何炅', weight: 72 },
  { text: '黄磊', weight: 68 },
  { text: '慢综艺', weight: 60 },
  { text: '诗意', weight: 52 },
];

// 主数据聚合
export const STATIC_DATA: DataBundle = {
  channels: CHANNELS,
  programs: PROGRAMS,
  regions: REGIONS,
  sentiment: SENTIMENT,
  generatedAt: new Date().toISOString(),
};