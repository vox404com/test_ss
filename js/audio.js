(function(){
'use strict';

function setSoundState(on, persist=true){
    if (soundToggle) soundToggle.textContent = on ? 'SOUND ON' : 'SOUND OFF';
    if (persist) safeSet(SOUND_KEY, on ? 'on' : 'off');
  }

  function prepareErrorAudio(){
    if (!bgAudio) return;
    if (!/EDM\.mp3(?:$|\?)/.test(bgAudio.getAttribute('src') || '')){
      bgAudio.src = 'EDM.mp3';
    }
    bgAudio.loop = true;
    bgAudio.volume = 0.88;
  }

  function prepareTransitionAudio(){
    if (!transitionAudio) return;
    if (!/noise\.mp3(?:$|\?)/.test(transitionAudio.getAttribute('src') || '')){
      transitionAudio.src = 'noise.mp3';
    }
    transitionAudio.loop = true;
    transitionAudio.volume = 0.88;
  }

  async function startTransitionAudio(){
    if (!transitionAudio) return false;
    prepareTransitionAudio();
    try{
      transitionAudio.currentTime = 0;
      await transitionAudio.play();
      return true;
    }catch(e){
      return false;
    }
  }

  function stopTransitionAudio(){
    if (!transitionAudio) return;
    transitionAudio.pause();
    transitionAudio.currentTime = 0;
  }
  async function startErrorAudio(persist=true){
    if (!bgAudio) return false;
    prepareErrorAudio();
    try{
      bgAudio.muted = false;
      bgAudio.volume = 0.88;
      if (bgAudio.currentTime < 0.05) bgAudio.currentTime = 0;
      await bgAudio.play();
      setSoundState(true, persist);
      return true;
    }catch(e){
      setSoundState(false, persist);
      return false;
    }
  }

  function stopErrorAudio(persist=true){
    if (bgAudio){
      bgAudio.pause();
      bgAudio.currentTime = 0;
      bgAudio.muted = false;
      bgAudio.volume = 0.88;
    }
    setSoundState(false, persist);
  }

  async function toggleSound(){

    if (!redRoute && !conversionPlayed){
      playConversion(true);
      return;
    }

    const actuallyPlaying = bgAudio && !bgAudio.paused && !bgAudio.muted;
    if (actuallyPlaying) stopErrorAudio(true);
    else await startErrorAudio(true);
  }

  function restoreSound(){

    stopTransitionAudio();
    stopErrorAudio(false);
    safeSet(SOUND_KEY, 'off');
  }

  window.setSoundState = setSoundState;
  window.startTransitionAudio = startTransitionAudio;
  window.stopTransitionAudio = stopTransitionAudio;
  window.startErrorAudio = startErrorAudio;
  window.stopErrorAudio = stopErrorAudio;
  window.toggleSound = toggleSound;
  window.restoreSound = restoreSound;
  Object.assign(window.VoxtekError || (window.VoxtekError = {}), {
    audio: { setSoundState, startTransitionAudio, stopTransitionAudio, startErrorAudio, stopErrorAudio, toggleSound, restoreSound }
  });
})();
