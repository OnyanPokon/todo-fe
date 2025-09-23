import { Reveal } from '@/components';
import { Button, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <section className="relative h-screen w-full bg-white">
      <div className="relative z-10 mx-auto flex h-full max-w-screen-sm flex-col items-center justify-center px-6 text-center">
        <Reveal>
          <Typography.Title>
            Catat, atur, selesaikan <span className="text-blue-500">My Todo</span>
          </Typography.Title>
        </Reveal>
        <Reveal>
          <div className="flex items-center justify-center">
            <small className="text-center">Atur kegiatanmu dengan mudah! Tambahkan, kelola, dan selesaikan daftar tugas harianmu agar semua urusan lebih terorganisir dan produktif.</small>
          </div>
        </Reveal>
        <Button className="mt-12" color="primary" variant="solid" onClick={() => navigate('/dashboard/todo')}>
          Mulai Buat Todo
        </Button>
      </div>
      <img src="/image_asset/city_sillhoute.png" className="absolute bottom-0 left-0 z-0 w-full" />
    </section>
  );
};

export default Home;
