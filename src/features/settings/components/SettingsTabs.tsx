import { Tab, TabList, TabPanel, Tabs } from '@/components/Tabs';
import UserProfileContainer from './UserProfileContainer';
import UserInfoContainer from './UserInfoContainer';

export default function SettingsTabs() {
  return (
    <Tabs>
      <TabList>
        <Tab index={0}>계정 정보</Tab>
        <Tab index={1}>기타 환경 설정</Tab>
      </TabList>
      <div>
        <TabPanel index={0} className='flex flex-col gap-4'>
          <UserProfileContainer />
          <UserInfoContainer />
        </TabPanel>
        <TabPanel index={1}>
          기본 언어 설정 (다국어 지원) 기본 테마 설정 (다크 모드 / 라이트 모드)
        </TabPanel>
      </div>
    </Tabs>
  );
}
