import { SocialMedia } from '../types';
import { usePersistentState } from './usePersistentState';

const INITIAL_SOCIAL: SocialMedia = {
    instagram: 'https://instagram.com/asgarjaya',
    facebook: 'https://facebook.com/asgarjaya.official',
    twitter: 'https://twitter.com/asgarjaya',
    youtube: 'https://youtube.com/asgarjaya'
};

export function useSocialMedia() {
    const [sosmed, setSosmed] = usePersistentState<SocialMedia>('asgar_social', INITIAL_SOCIAL);

    const updateSocialMedia = (platform: keyof SocialMedia, url: string) => {
        setSosmed(prev => ({ ...prev, [platform]: url }));
    };

    const saveSocialMedia = () => {
        // This is already persisted, but we can show a success message
        return true;
    };

    return { sosmed, updateSocialMedia, saveSocialMedia, setSosmed };
}
