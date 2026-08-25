(function(){
    var script = {
 "defaultVRPointer": "laser",
 "start": "this.init(); this.playList_2947269A_3439_D205_41B5_C6E5830A16A4.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_25034493_33E9_760A_41C1_7D2B99C8F069].forEach(function(component) { component.set('visible', false); }) }",
 "children": [
  "this.MainViewer",
  "this.IconButton_25034493_33E9_760A_41C1_7D2B99C8F069",
  "this.Container_294575F1_33DB_3607_4188_D78EDE2EEDB6",
  "this.Image_2A2CDB88_33DF_D205_41C6_5B4EDD1864B8",
  "this.HTMLText_28F3AC8A_33D9_7605_41BB_DABA1E9D7493",
  "this.Image_2EA7D41E_342F_363D_41C4_96D98C3AFEFE",
  "this.Image_2F5ECAF4_342B_520E_41C4_C862677A47F7"
 ],
 "height": "100%",
 "id": "rootPlayer",
 "paddingLeft": 0,
 "backgroundPreloadEnabled": true,
 "propagateClick": false,
 "scrollBarWidth": 10,
 "overflow": "visible",
 "minHeight": 20,
 "paddingBottom": 0,
 "class": "Player",
 "verticalAlign": "top",
 "width": "100%",
 "desktopMipmappingEnabled": false,
 "definitions": [{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 122.98,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2870377D_3439_D2FF_419F_71B5F25C8C63"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 148.35,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2853D75D_3439_D23F_41B3_CEC1E8015383"
},
{
 "thumbnailUrl": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_t.jpg",
 "partial": false,
 "label": "2",
 "id": "panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
   "backwardYaw": 7.04,
   "yaw": -1.88,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
   "backwardYaw": -16.07,
   "yaw": 176.62,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5",
   "backwardYaw": 42.21,
   "yaw": -61.17,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
   "backwardYaw": -97.72,
   "yaw": 93.34,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_3DA29859_33DB_5E07_41C6_387DF2139194",
  "this.overlay_22680B34_33EB_320E_41B1_F6891AD9448E",
  "this.overlay_213935FE_33EB_F1FA_41B8_733AA3644F4C",
  "this.overlay_21226333_33EB_520B_41C6_F3B5F1685FA2"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 435.44,
   "angle": 79.58,
   "y": 245.25,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "items": [
  "this.PanoramaPlayListItem_2958369A_3439_D205_4174_4496B7E5194F",
  "this.PanoramaPlayListItem_2959569A_3439_D205_41B9_E46A531A2BC7",
  "this.PanoramaPlayListItem_2959269A_3439_D205_41C1_5288305015B9",
  "this.PanoramaPlayListItem_2959A69A_3439_D205_41A2_BBABFE2DBADB",
  "this.PanoramaPlayListItem_295A369A_3439_D205_41B0_C2011C8999F0",
  "this.PanoramaPlayListItem_295AB69A_3439_D205_418C_440097EC13FA",
  "this.PanoramaPlayListItem_295B069A_3439_D205_41BB_4CFDB0EA5B00"
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -3.38,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2848573B_3439_D27A_41C0_D1B0CE392B04"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 118.83,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_296E06B4_3439_D20E_4195_90268E8483CF"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -172.96,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_298E16C9_3439_D206_41B4_CA21C28E1043"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 20.36,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2843F74C_3439_D21D_41C7_38689BB99117"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -89.06,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_297236C4_3439_D20D_41A9_DD4F2438AEBA"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 3.27,
  "pitch": -34.92,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_camera"
},
{
 "thumbnailUrl": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_t.jpg",
 "height": 735,
 "label": "MINI MAP",
 "id": "map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
 "width": 805,
 "image": {
  "levels": [
   {
    "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5.jpeg",
    "width": 805,
    "height": 735,
    "class": "ImageResourceLevel"
   },
   {
    "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_lq.jpeg",
    "width": 267,
    "height": 244,
    "tags": "preload",
    "class": "ImageResourceLevel"
   }
  ],
  "class": "ImageResource"
 },
 "fieldOfViewOverlayInsideOpacity": 0.27,
 "fieldOfViewOverlayOutsideColor": "#000000",
 "maximumZoomFactor": 1.2,
 "fieldOfViewOverlayRadiusScale": 0.13,
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "initialZoomFactor": 1,
 "overlays": [
  "this.overlay_2553DB22_33E9_520A_41C9_B4174DBBC6BD",
  "this.overlay_251257D4_33EB_F20E_41BB_37E3E7CA7EB7",
  "this.overlay_2BFACDBD_33EB_567E_41AA_A4066E1D334F",
  "this.overlay_242E50E3_33EA_EE0B_41AA_1B9299BB1A5C",
  "this.overlay_2BE4E585_33E9_360F_41C0_221EBC9CADED",
  "this.overlay_2AE6B2DE_33E9_523D_41B6_6F1678A10BCA",
  "this.overlay_2B60BCB0_33E9_D605_41C6_00DAD17030DC"
 ],
 "fieldOfViewOverlayOutsideOpacity": 0,
 "class": "Map",
 "scaleMode": "fit_inside",
 "minimumZoomFactor": 0.5
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -172.71,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2861B766_3439_D20A_41B9_20942DC62A7A"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 125.73,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_29BB56E9_3439_D207_41C8_DA01B39A5376"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 163.93,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_299A06C9_3439_D206_41B6_292796DC972C"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 10.05,
  "pitch": -41.2,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_camera"
},
{
 "items": [
  {
   "begin": "this.MapViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "player": "this.MapViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_2947269A_3439_D205_41B5_C6E5830A16A4",
 "class": "PlayList"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 9.55,
  "pitch": -38.69,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_camera"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -158.4,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2884678D_3439_D21F_41B8_701908FC9FF5"
},
{
 "thumbnailUrl": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_t.jpg",
 "partial": false,
 "label": "4",
 "id": "panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
   "backwardYaw": -31.65,
   "yaw": -33.15,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
   "backwardYaw": -80.38,
   "yaw": 93.96,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
   "backwardYaw": 7.29,
   "yaw": -159.64,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
   "backwardYaw": 93.34,
   "yaw": -97.72,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_3C24E38E_33EA_F21D_418B_DF0BED92D3FF",
  "this.overlay_2165798C_33F9_DE1D_41C8_0E72BBC7540D",
  "this.overlay_27C0969D_33F9_323F_41BB_650563E829C3",
  "this.overlay_20AE19E5_33FB_3E0E_41B0_D166D77DC3FF"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 476.47,
   "angle": 77.42,
   "y": 349.75,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 178.12,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_28346728_3439_D206_41C5_595A2603BB27"
},
{
 "thumbnailUrl": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_t.jpg",
 "partial": false,
 "label": "5",
 "id": "panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
   "backwardYaw": -54.27,
   "yaw": -57.02,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5",
   "backwardYaw": -38.93,
   "yaw": 70.85,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
   "backwardYaw": -33.15,
   "yaw": -31.65,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
   "backwardYaw": -1.88,
   "yaw": 7.04,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_21897C68_33F7_F606_41B8_81058C3EAA75",
  "this.overlay_213B4C78_33F7_5605_41AC_26996B62AE13",
  "this.overlay_20FFFA20_33F6_D206_41C2_81D78B09F361",
  "this.overlay_20C54303_33FB_720B_41C3_7C0BF36E879A"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 602.65,
   "angle": -100.27,
   "y": 225.12,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "movementMode": "constrained",
 "id": "MapViewerMapPlayer",
 "viewerArea": "this.MapViewer",
 "class": "MapPlayer"
},
{
 "displayMovements": [
  {
   "easing": "linear",
   "duration": 1000,
   "class": "TargetRotationalCameraDisplayMovement"
  },
  {
   "easing": "cubic_in_out",
   "duration": 3000,
   "targetPitch": -19.85,
   "targetStereographicFactor": 0,
   "class": "TargetRotationalCameraDisplayMovement"
  }
 ],
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -1.76,
  "pitch": -19.85,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_camera",
 "displayOriginPosition": {
  "class": "RotationalCameraDisplayPosition",
  "yaw": -1.76,
  "stereographicFactor": 1,
  "pitch": -90,
  "hfov": 165
 }
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -109.15,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2968D6AA_3439_D205_41BF_75B13EFF7D32"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -138.55,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_297826B9_3439_D206_4196_1610AB472D64"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -86.66,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_28781774_3439_D20E_41C7_78D22BA77636"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 141.07,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_29B726F3_3439_D20A_41C4_815FC4EC198F"
},
{
 "thumbnailUrl": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_t.jpg",
 "partial": false,
 "label": "1",
 "id": "panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
   "backwardYaw": 176.62,
   "yaw": -16.07,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932",
   "backwardYaw": -37.69,
   "yaw": 41.45,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
   "backwardYaw": -159.64,
   "yaw": 7.29,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
   "backwardYaw": -148.85,
   "yaw": 29.4,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_3E110C34_33D9_760D_41C7_01C21B39889F",
  "this.overlay_23EE6395_33E9_320F_41B2_8F6643612A42",
  "this.overlay_2357739C_33E9_723D_41B0_D86F2D9368DB",
  "this.overlay_223BE7A7_33E9_D20B_41C8_84654BB8AC57"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 169.86,
   "angle": 62.42,
   "y": 362.94,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "thumbnailUrl": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_t.jpg",
 "partial": false,
 "label": "3",
 "id": "panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
   "backwardYaw": -57.02,
   "yaw": -54.27,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
   "backwardYaw": 29.4,
   "yaw": -148.85,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932",
   "backwardYaw": 21.6,
   "yaw": 90.94,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
   "backwardYaw": 93.96,
   "yaw": -80.38,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_3C302AB1_33E9_5206_41B1_45B7F38FB446",
  "this.overlay_201BA2E0_33FF_5206_41C8_52B4E77E2462",
  "this.overlay_2766A57C_33FF_56FD_41C5_8250A8995575",
  "this.overlay_20029B14_33FF_320D_41A6_9049B0EE9838"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 453.25,
   "angle": 85.94,
   "y": 533.98,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 11.81,
  "pitch": -50.75,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_camera"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -0.5,
  "pitch": -34.67,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_camera"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 146.85,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_28305723_3439_D20A_41BC_1A65D632A08C"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 99.62,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_2869A765_3439_D20E_41C4_826D78B6669A"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 31.15,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_285BE754_3439_D20D_41C6_38164EB8326D"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -86.04,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_289F5795_3439_D20F_41C9_64DAE4B6B75E"
},
{
 "thumbnailUrl": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_t.jpg",
 "partial": false,
 "label": "6",
 "id": "panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
   "backwardYaw": 41.45,
   "yaw": -37.69,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
   "backwardYaw": 90.94,
   "yaw": 21.6,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_3C2EB64D_33E9_321F_41BB_0E4ED6D01133",
  "this.overlay_279906F8_33F9_3206_41B4_2A20D8B5D4DE"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 433.12,
   "angle": 0,
   "y": 634.61,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "thumbnailUrl": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_t.jpg",
 "partial": false,
 "label": "8",
 "id": "panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5",
 "frames": [
  {
   "thumbnailUrl": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_t.jpg",
   "front": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/f/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/f/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/f/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/f/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/f/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/u/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/u/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/u/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/u/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/u/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/r/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/r/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/r/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/r/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/r/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame",
   "back": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/b/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/b/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/b/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/b/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/b/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/d/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/d/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/d/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/d/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/d/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/l/0/{row}_{column}.jpg",
      "colCount": 9,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 4608,
      "rowCount": 9,
      "height": 4608
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/l/1/{row}_{column}.jpg",
      "colCount": 5,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 2560,
      "rowCount": 5,
      "height": 2560
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/l/2/{row}_{column}.jpg",
      "colCount": 3,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1536,
      "rowCount": 3,
      "height": 1536
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/l/3/{row}_{column}.jpg",
      "colCount": 2,
      "tags": "ondemand",
      "class": "TiledImageResourceLevel",
      "width": 1024,
      "rowCount": 2,
      "height": 1024
     },
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0/l/4/{row}_{column}.jpg",
      "colCount": 1,
      "tags": [
       "ondemand",
       "preload"
      ],
      "class": "TiledImageResourceLevel",
      "width": 512,
      "rowCount": 1,
      "height": 512
     }
    ],
    "class": "ImageResource"
   }
  }
 ],
 "adjacentPanoramas": [
  {
   "panorama": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
   "backwardYaw": 70.85,
   "yaw": -38.93,
   "distance": 1,
   "class": "AdjacentPanorama"
  },
  {
   "panorama": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
   "backwardYaw": -61.17,
   "yaw": 42.21,
   "distance": 1,
   "class": "AdjacentPanorama"
  }
 ],
 "vfov": 180,
 "hfovMax": 130,
 "overlays": [
  "this.overlay_223DBE80_33E9_5206_41B9_E14028392A89",
  "this.overlay_213F5361_33F7_3206_4185_BFD5BE0C275B"
 ],
 "class": "Panorama",
 "hfov": 360,
 "pitch": 0,
 "mapLocations": [
  {
   "map": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "x": 520.59,
   "angle": 169.45,
   "y": 116.75,
   "class": "PanoramaMapLocation"
  }
 ]
},
{
 "items": [
  {
   "begin": "this.MapViewerMapPlayer.set('movementMode', 'free_drag_and_rotation')",
   "media": "this.map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5",
   "player": "this.MapViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_2947C69A_3439_D205_41C5_C87CE596C8ED",
 "class": "PlayList"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 82.28,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_29A0E6E4_3439_D20E_41B2_F7ADB2DED3E5"
},
{
 "mouseControlMode": "drag_acceleration",
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true,
 "id": "MainViewerPanoramaPlayer",
 "touchControlMode": "drag_rotation"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -137.79,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_299496D9_3439_D206_41B2_B2EF8347EC60"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 142.31,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_284DA743_3439_D20A_41C7_D8C69DF3E656"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": 0.75,
  "pitch": -36.68,
  "class": "PanoramaCameraPosition"
 },
 "id": "panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_camera"
},
{
 "initialSequence": {
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "yawSpeed": 7.96,
    "class": "DistancePanoramaCameraMovement"
   }
  ],
  "class": "PanoramaCameraSequence",
  "restartMovementOnUserInteraction": false
 },
 "automaticZoomSpeed": 10,
 "class": "PanoramaCamera",
 "initialPosition": {
  "yaw": -150.6,
  "pitch": 0,
  "class": "PanoramaCameraPosition"
 },
 "id": "camera_28896785_3439_D20F_419E_167F315A6757"
},
{
 "playbackBarBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "id": "MainViewer",
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "playbackBarBackgroundOpacity": 1,
 "toolTipShadowOpacity": 1,
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadShadowColor": "#000000",
 "propagateClick": false,
 "playbackBarHeadBorderSize": 0,
 "progressRight": 0,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "width": "100%",
 "minHeight": 50,
 "paddingBottom": 0,
 "vrPointerSelectionTime": 2000,
 "progressOpacity": 1,
 "firstTransitionDuration": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "displayTooltipInTouchScreens": true,
 "progressBottom": 0,
 "minWidth": 100,
 "playbackBarOpacity": 1,
 "toolTipFontColor": "#606060",
 "borderSize": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "vrPointerColor": "#FFFFFF",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressHeight": 10,
 "toolTipBackgroundColor": "#F6F6F6",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "progressBackgroundOpacity": 1,
 "progressBorderSize": 0,
 "height": "100%",
 "shadow": false,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderRadius": 0,
 "toolTipBorderSize": 1,
 "paddingTop": 0,
 "toolTipPaddingRight": 6,
 "transitionDuration": 500,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipPaddingTop": 4,
 "borderRadius": 0,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "toolTipDisplayTime": 600,
 "toolTipBorderRadius": 3,
 "toolTipPaddingLeft": 6,
 "progressBackgroundColorDirection": "vertical",
 "playbackBarBottom": 5,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBarBorderColor": "#000000",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeadOpacity": 1,
 "progressBorderColor": "#000000",
 "toolTipShadowSpread": 0,
 "paddingRight": 0,
 "toolTipBorderColor": "#767676",
 "class": "ViewerArea",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipShadowVerticalLength": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadShadowVerticalLength": 0,
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipShadowBlurRadius": 3,
 "playbackBarHeadWidth": 6,
 "playbackBarRight": 0,
 "toolTipTextShadowColor": "#000000",
 "transitionMode": "blending",
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarProgressBorderSize": 0,
 "toolTipFontWeight": "normal",
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "playbackBarHeadShadowHorizontalLength": 0
},
{
 "cursor": "hand",
 "maxHeight": 128,
 "toolTipBorderRadius": 3,
 "id": "IconButton_25034493_33E9_760A_41C1_7D2B99C8F069",
 "left": "47.17%",
 "paddingLeft": 0,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "width": 61,
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowOpacity": 1,
 "toolTipShadowSpread": 0,
 "propagateClick": false,
 "minHeight": 1,
 "paddingBottom": 0,
 "toolTipBorderColor": "#767676",
 "class": "IconButton",
 "verticalAlign": "middle",
 "toolTipTextShadowOpacity": 0,
 "transparencyActive": true,
 "toolTip": "Fullscreen",
 "paddingRight": 0,
 "toolTipOpacity": 1,
 "toolTipShadowVerticalLength": 0,
 "toolTipFontSize": 12,
 "minWidth": 1,
 "toolTipShadowBlurRadius": 3,
 "bottom": "3.53%",
 "mode": "toggle",
 "toolTipTextShadowColor": "#000000",
 "borderSize": 0,
 "toolTipBackgroundColor": "#F6F6F6",
 "toolTipFontColor": "#606060",
 "toolTipPaddingBottom": 4,
 "toolTipFontWeight": "normal",
 "toolTipTextShadowBlurRadius": 3,
 "height": 44.05,
 "toolTipBorderSize": 1,
 "toolTipShadowColor": "#333333",
 "toolTipPaddingRight": 6,
 "horizontalAlign": "center",
 "data": {
  "name": "IconButton1493"
 },
 "shadow": false,
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "iconURL": "skin/IconButton_25034493_33E9_760A_41C1_7D2B99C8F069.png",
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "maxWidth": 128,
 "borderRadius": 0,
 "toolTipDisplayTime": 600
},
{
 "children": [
  "this.MapViewer",
  "this.Image_2AAD5265_33DE_F20F_419F_1D8FB830AA3E"
 ],
 "height": "39.035%",
 "id": "Container_294575F1_33DB_3607_4188_D78EDE2EEDB6",
 "left": "0.6%",
 "paddingLeft": 0,
 "propagateClick": false,
 "scrollBarWidth": 10,
 "overflow": "scroll",
 "minHeight": 1,
 "paddingBottom": 0,
 "class": "Container",
 "verticalAlign": "top",
 "width": "24.608%",
 "creationPolicy": "inAdvance",
 "paddingRight": 0,
 "bottom": "0.77%",
 "scrollBarColor": "#000000",
 "scrollBarVisible": "rollOver",
 "layout": "absolute",
 "minWidth": 1,
 "borderSize": 0,
 "gap": 10,
 "scrollBarMargin": 2,
 "shadow": false,
 "horizontalAlign": "left",
 "data": {
  "name": "Container17973"
 },
 "paddingTop": 0,
 "contentOpaque": false,
 "visible": false,
 "backgroundOpacity": 0,
 "scrollBarOpacity": 0.5,
 "borderRadius": 0
},
{
 "maxHeight": 101,
 "height": "6.064%",
 "id": "Image_2A2CDB88_33DF_D205_41C6_5B4EDD1864B8",
 "paddingLeft": 0,
 "right": "44.27%",
 "propagateClick": false,
 "url": "skin/Image_2A2CDB88_33DF_D205_41C6_5B4EDD1864B8.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "class": "Image",
 "verticalAlign": "middle",
 "width": "3.438%",
 "paddingRight": 0,
 "bottom": "2.76%",
 "borderSize": 0,
 "click": "this.setComponentVisibility(this.Container_294575F1_33DB_3607_4188_D78EDE2EEDB6, true, 0, null, null, false)",
 "minWidth": 1,
 "shadow": false,
 "horizontalAlign": "center",
 "data": {
  "name": "Image18312"
 },
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "maxWidth": 101,
 "borderRadius": 0
},
{
 "height": "11.356%",
 "id": "HTMLText_28F3AC8A_33D9_7605_41BB_DABA1E9D7493",
 "left": "4.28%",
 "paddingLeft": 20,
 "propagateClick": false,
 "scrollBarWidth": 10,
 "minHeight": 1,
 "paddingBottom": 20,
 "class": "HTMLText",
 "width": "18.818%",
 "paddingRight": 20,
 "minWidth": 1,
 "top": "0.99%",
 "scrollBarVisible": "rollOver",
 "scrollBarOpacity": 0.5,
 "borderSize": 0,
 "html": "<div style=\"text-align:left; color:#000; \"><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ff0000;font-size:19px;\"><B>PANORAMA 360 DRAJAT</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:16px;font-family:'Arial Narrow';\"><B>RUMAH JABATAN BUPATI &amp; WAKIL BUPATI</B></SPAN></SPAN></DIV><DIV STYLE=\"text-align:left;\"><SPAN STYLE=\"letter-spacing:0px;color:#000000;font-family:Arial, Helvetica, sans-serif;\"><SPAN STYLE=\"color:#ffffff;font-size:16px;font-family:'Arial Narrow';\"><B>KABUPATEN KOLAKA UTARA</B></SPAN></SPAN></DIV></div>",
 "scrollBarMargin": 2,
 "scrollBarColor": "#000000",
 "shadow": false,
 "data": {
  "name": "HTMLText53815"
 },
 "paddingTop": 20,
 "backgroundOpacity": 0,
 "borderRadius": 0
},
{
 "maxHeight": 512,
 "id": "Image_2EA7D41E_342F_363D_41C4_96D98C3AFEFE",
 "left": "0.66%",
 "paddingLeft": 0,
 "propagateClick": false,
 "url": "skin/Image_2EA7D41E_342F_363D_41C4_96D98C3AFEFE.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "class": "Image",
 "verticalAlign": "middle",
 "width": "4.101%",
 "paddingRight": 0,
 "minWidth": 1,
 "top": "0%",
 "height": "11.025%",
 "borderSize": 0,
 "shadow": false,
 "horizontalAlign": "center",
 "data": {
  "name": "Image20132"
 },
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "maxWidth": 512,
 "borderRadius": 0
},
{
 "maxHeight": 101,
 "height": "6.395%",
 "id": "Image_2F5ECAF4_342B_520E_41C4_C862677A47F7",
 "left": "41.74%",
 "paddingLeft": 0,
 "propagateClick": false,
 "url": "skin/Image_2F5ECAF4_342B_520E_41C4_C862677A47F7.png",
 "minHeight": 1,
 "paddingBottom": 0,
 "class": "Image",
 "verticalAlign": "middle",
 "width": "3.498%",
 "cursor": "hand",
 "paddingRight": 0,
 "bottom": "2.54%",
 "borderSize": 0,
 "click": "this.openLink('https://maps.app.goo.gl/H1GGD8Y3dYTWBXq97', '_blank')",
 "minWidth": 1,
 "shadow": false,
 "horizontalAlign": "center",
 "data": {
  "name": "Image20853"
 },
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "maxWidth": 101,
 "borderRadius": 0
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9, this.camera_299A06C9_3439_D206_41B6_292796DC972C); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_21935692_33D9_7205_41C5_608ACBC2D917",
   "pitch": -9.91,
   "yaw": 176.62,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.98,
   "distance": 100
  }
 ],
 "id": "overlay_3DA29859_33DB_5E07_41C6_387DF2139194",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 10.98,
   "yaw": 176.62,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_1_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -9.91,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11, this.camera_298E16C9_3439_D206_41B4_CA21C28E1043); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_25264332_33E9_320A_41C9_0D31AA06F834",
   "pitch": -1.62,
   "yaw": -1.88,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.89,
   "distance": 100
  }
 ],
 "id": "overlay_22680B34_33EB_320E_41B1_F6891AD9448E",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.89,
   "yaw": -1.88,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.62,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5, this.camera_299496D9_3439_D206_41B2_B2EF8347EC60); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_25269332_33E9_320A_41C8_764EF008B38F",
   "pitch": -1.87,
   "yaw": -61.17,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.89,
   "distance": 100
  }
 ],
 "id": "overlay_213935FE_33EB_F1FA_41B8_733AA3644F4C",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.89,
   "yaw": -61.17,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.87,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27, this.camera_29A0E6E4_3439_D20E_41B2_F7ADB2DED3E5); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2526E332_33E9_320A_41B1_5CE38F1641DA",
   "pitch": -7.65,
   "yaw": 93.34,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.79,
   "distance": 100
  }
 ],
 "id": "overlay_21226333_33EB_520B_41C6_F3B5F1685FA2",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.79,
   "yaw": 93.34,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -7.65,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "media": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9",
 "camera": "this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_2958369A_3439_D205_4174_4496B7E5194F, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 0, 1)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_2958369A_3439_D205_4174_4496B7E5194F"
},
{
 "media": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB",
 "camera": "this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_2959569A_3439_D205_41B9_E46A531A2BC7, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 1, 2)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_2959569A_3439_D205_41B9_E46A531A2BC7"
},
{
 "media": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4",
 "camera": "this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_2959269A_3439_D205_41C1_5288305015B9, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 2, 3)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_2959269A_3439_D205_41C1_5288305015B9"
},
{
 "media": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27",
 "camera": "this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_2959A69A_3439_D205_41A2_BBABFE2DBADB, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 3, 4)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_2959A69A_3439_D205_41A2_BBABFE2DBADB"
},
{
 "media": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11",
 "camera": "this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_295A369A_3439_D205_41B0_C2011C8999F0, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 4, 5)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_295A369A_3439_D205_41B0_C2011C8999F0"
},
{
 "media": "this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932",
 "camera": "this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_camera",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_295AB69A_3439_D205_418C_440097EC13FA, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 5, 6)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_295AB69A_3439_D205_418C_440097EC13FA"
},
{
 "media": "this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5",
 "camera": "this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_camera",
 "end": "this.trigger('tourEnded')",
 "class": "PanoramaPlayListItem",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_295B069A_3439_D205_41BB_4CFDB0EA5B00, this.MapViewerMapPlayer); this.setEndToItemIndex(this.mainPlayList, 6, 0)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_295B069A_3439_D205_41BB_4CFDB0EA5B00"
},
{
 "map": {
  "width": 42,
  "x": 148.86,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_0_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 340.94
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 148.86,
  "y": 340.94,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_0.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_2553DB22_33E9_520A_41C9_B4174DBBC6BD",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 414.44,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_1_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 223.25
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 414.44,
  "y": 223.25,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_1.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_251257D4_33EB_F20E_41BB_37E3E7CA7EB7",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 455.47,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_2_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 327.75
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 455.47,
  "y": 327.75,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_2.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_2BFACDBD_33EB_567E_41AA_A4066E1D334F",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 432.25,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_3_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 511.98
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 432.25,
  "y": 511.98,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_3.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_242E50E3_33EA_EE0B_41AA_1B9299BB1A5C",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 412.12,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_4_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 612.61
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 412.12,
  "y": 612.61,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_4.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_2BE4E585_33E9_360F_41C0_221EBC9CADED",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 499.59,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_5_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 94.75
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 499.59,
  "y": 94.75,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_5.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_2AE6B2DE_33E9_523D_41B6_6F1678A10BCA",
 "data": {
  "label": "Image"
 }
},
{
 "map": {
  "width": 42,
  "x": 581.65,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_6_map.gif",
     "width": 16,
     "height": 16,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "offsetX": 0,
  "class": "HotspotMapOverlayMap",
  "offsetY": 0,
  "height": 44,
  "y": 203.12
 },
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea"
  }
 ],
 "rollOverDisplay": false,
 "image": {
  "x": 581.65,
  "y": 203.12,
  "class": "HotspotMapOverlayImage",
  "width": 42,
  "image": {
   "levels": [
    {
     "url": "media/map_24627C8F_33EF_D61B_41C2_A6A9D82EF5E5_HS_6.png",
     "width": 42,
     "height": 44,
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "height": 44
 },
 "class": "AreaHotspotMapOverlay",
 "useHandCursor": true,
 "id": "overlay_2B60BCB0_33E9_D605_41C6_00DAD17030DC",
 "data": {
  "label": "Image"
 }
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9, this.camera_2861B766_3439_D20A_41B9_20942DC62A7A); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_25278332_33E9_320A_418A_9A307A3EF034",
   "pitch": -2.5,
   "yaw": -159.64,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 10.88,
   "distance": 100
  }
 ],
 "id": "overlay_3C24E38E_33EA_F21D_418B_DF0BED92D3FF",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 10.88,
   "yaw": -159.64,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.5,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB, this.camera_28781774_3439_D20E_41C7_78D22BA77636); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2446D1EE_33F9_2E1A_41BA_8A2D32A44325",
   "pitch": -11.67,
   "yaw": -97.72,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.36,
   "distance": 100
  }
 ],
 "id": "overlay_2165798C_33F9_DE1D_41C8_0E72BBC7540D",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.36,
   "yaw": -97.72,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.67,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11, this.camera_2853D75D_3439_D23F_41B3_CEC1E8015383); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2446B1EE_33F9_2E1A_41BB_EA35A3CFA0B0",
   "pitch": -4.13,
   "yaw": -33.15,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.62,
   "distance": 100
  }
 ],
 "id": "overlay_27C0969D_33F9_323F_41BB_650563E829C3",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.62,
   "yaw": -33.15,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.13,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4, this.camera_2869A765_3439_D20E_41C4_826D78B6669A); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_244761EE_33F9_2E1A_41BA_8350C399F8AE",
   "pitch": -7.65,
   "yaw": 93.96,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.53,
   "distance": 100
  }
 ],
 "id": "overlay_20AE19E5_33FB_3E0E_41B0_D166D77DC3FF",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.53,
   "yaw": 93.96,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -7.65,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB, this.camera_28346728_3439_D206_41C5_595A2603BB27); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2447F1EE_33F9_2E1A_41BE_8CB21CE84685",
   "pitch": -16.69,
   "yaw": 7.04,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.04,
   "distance": 100
  }
 ],
 "id": "overlay_21897C68_33F7_F606_41B8_81058C3EAA75",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.04,
   "yaw": 7.04,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -16.69,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5, this.camera_29B726F3_3439_D20A_41C4_815FC4EC198F); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_244781EE_33F9_2E1A_41C6_37D2B165E763",
   "pitch": -12.67,
   "yaw": 70.85,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.3,
   "distance": 100
  }
 ],
 "id": "overlay_213B4C78_33F7_5605_41AC_26996B62AE13",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.3,
   "yaw": 70.85,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -12.67,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27, this.camera_28305723_3439_D20A_41BC_1A65D632A08C); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_244411EE_33F9_2E1A_41C1_0D3618F3E522",
   "pitch": -13.18,
   "yaw": -31.65,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.27,
   "distance": 100
  }
 ],
 "id": "overlay_20FFFA20_33F6_D206_41C2_81D78B09F361",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.27,
   "yaw": -31.65,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.18,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4, this.camera_29BB56E9_3439_D207_41C8_DA01B39A5376); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2444D1EE_33F9_2E1A_4178_1B67CC50356D",
   "pitch": -8.4,
   "yaw": -57.02,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.5,
   "distance": 100
  }
 ],
 "id": "overlay_20C54303_33FB_720B_41C3_7C0BF36E879A",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.5,
   "yaw": -57.02,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -8.4,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "playbackBarBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "id": "MapViewer",
 "left": "0.33%",
 "paddingLeft": 0,
 "playbackBarBackgroundOpacity": 1,
 "toolTipFontStyle": "normal",
 "toolTipFontFamily": "Arial",
 "vrPointerSelectionColor": "#FF6600",
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadShadowColor": "#000000",
 "propagateClick": false,
 "toolTipShadowOpacity": 1,
 "progressRight": 0,
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "width": "94.529%",
 "minHeight": 1,
 "paddingBottom": 0,
 "playbackBarHeadBorderSize": 0,
 "vrPointerSelectionTime": 2000,
 "progressOpacity": 1,
 "firstTransitionDuration": 0,
 "progressBarBackgroundColorDirection": "vertical",
 "playbackBarHeadShadow": true,
 "displayTooltipInTouchScreens": true,
 "progressBottom": 2,
 "minWidth": 1,
 "playbackBarOpacity": 1,
 "toolTipFontColor": "#606060",
 "borderSize": 0,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "vrPointerColor": "#FFFFFF",
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "progressHeight": 10,
 "toolTipBackgroundColor": "#F6F6F6",
 "progressBarOpacity": 1,
 "playbackBarHeadShadowOpacity": 0.7,
 "progressBackgroundOpacity": 1,
 "progressBorderSize": 0,
 "height": "94.237%",
 "shadow": false,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderRadius": 0,
 "toolTipBorderSize": 1,
 "paddingTop": 0,
 "toolTipPaddingRight": 6,
 "transitionDuration": 500,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "toolTipPaddingTop": 4,
 "borderRadius": 0,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "toolTipDisplayTime": 600,
 "toolTipBorderRadius": 3,
 "toolTipPaddingLeft": 6,
 "progressBackgroundColorDirection": "vertical",
 "playbackBarBottom": 0,
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBarBorderColor": "#000000",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeadOpacity": 1,
 "progressBorderColor": "#000000",
 "toolTipShadowSpread": 0,
 "paddingRight": 0,
 "toolTipBorderColor": "#767676",
 "class": "ViewerArea",
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "toolTipShadowVerticalLength": 0,
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarHeadShadowVerticalLength": 0,
 "toolTipOpacity": 1,
 "toolTipFontSize": "1.11vmin",
 "playbackBarHeight": 10,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipShadowBlurRadius": 3,
 "bottom": "0.43%",
 "playbackBarRight": 0,
 "toolTipTextShadowColor": "#000000",
 "transitionMode": "blending",
 "playbackBarHeadWidth": 6,
 "toolTipTextShadowBlurRadius": 3,
 "playbackBarProgressBorderSize": 0,
 "toolTipFontWeight": "normal",
 "progressBarBorderRadius": 0,
 "progressBarBorderSize": 0,
 "toolTipPaddingBottom": 4,
 "playbackBarProgressBorderRadius": 0,
 "toolTipShadowColor": "#333333",
 "playbackBarBorderRadius": 0,
 "data": {
  "name": "MapViewer"
 },
 "playbackBarProgressBorderColor": "#000000",
 "playbackBarHeadBorderRadius": 0,
 "playbackBarHeadBorderColor": "#000000",
 "progressLeft": 0,
 "playbackBarHeadShadowHorizontalLength": 0
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB, this.camera_2848573B_3439_D27A_41C0_D1B0CE392B04); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_21926690_33D9_7205_41BF_ED8CBE35B435",
   "pitch": -4.38,
   "yaw": -16.07,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.11,
   "distance": 100
  }
 ],
 "id": "overlay_3E110C34_33D9_760D_41C7_01C21B39889F",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.11,
   "yaw": -16.07,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_1_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.38,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27, this.camera_2843F74C_3439_D21D_41C7_38689BB99117); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2773DBF1_33E9_3207_41A1_66E8FCFDBA28",
   "pitch": -10.66,
   "yaw": 7.29,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.94,
   "distance": 100
  }
 ],
 "id": "overlay_23EE6395_33E9_320F_41B2_8F6643612A42",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.94,
   "yaw": 7.29,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -10.66,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4, this.camera_285BE754_3439_D20D_41C6_38164EB8326D); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_27732BF1_33E9_3207_41B6_3EDED826EB4F",
   "pitch": -10.16,
   "yaw": 29.4,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.96,
   "distance": 100
  }
 ],
 "id": "overlay_2357739C_33E9_723D_41B0_D86F2D9368DB",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.96,
   "yaw": 29.4,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -10.16,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932, this.camera_284DA743_3439_D20A_41C7_D8C69DF3E656); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_27736BF3_33E9_320B_4197_39B0318B3E49",
   "pitch": -2.62,
   "yaw": 41.45,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 12.14,
   "distance": 100
  }
 ],
 "id": "overlay_223BE7A7_33E9_D20B_41C8_84654BB8AC57",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 12.14,
   "yaw": 41.45,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_4_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.62,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9, this.camera_28896785_3439_D20F_419E_167F315A6757); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_25273332_33E9_320A_41BE_7F4F4D0BDB13",
   "pitch": -1.75,
   "yaw": -148.85,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.89,
   "distance": 100
  }
 ],
 "id": "overlay_3C302AB1_33E9_5206_41B1_45B7F38FB446",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.89,
   "yaw": -148.85,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.75,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC235C7_33DF_360B_41B8_EB745D365E27, this.camera_289F5795_3439_D20F_41C9_64DAE4B6B75E); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_242215CD_33F9_361E_41AD_C83291AF59B4",
   "pitch": -11.92,
   "yaw": -80.38,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.34,
   "distance": 100
  }
 ],
 "id": "overlay_201BA2E0_33FF_5206_41C8_52B4E77E2462",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.34,
   "yaw": -80.38,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.92,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932, this.camera_2884678D_3439_D21F_41B8_701908FC9FF5); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_242235CD_33F9_361E_41C6_B3EEB31034E6",
   "pitch": -7.15,
   "yaw": 90.94,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.55,
   "distance": 100
  }
 ],
 "id": "overlay_2766A57C_33FF_56FD_41C5_8250A8995575",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.55,
   "yaw": 90.94,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_2_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -7.15,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11, this.camera_2870377D_3439_D2FF_419F_71B5F25C8C63); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2422A5CD_33F9_361E_41B8_24152A3A9F9D",
   "pitch": -0.87,
   "yaw": -54.27,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.66,
   "distance": 100
  }
 ],
 "id": "overlay_20029B14_33FF_320D_41A6_9049B0EE9838",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.66,
   "yaw": -54.27,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_3_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.87,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9, this.camera_297826B9_3439_D206_4196_1610AB472D64); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_2527D332_33E9_320A_41B9_0FC47133018F",
   "pitch": -7.4,
   "yaw": -37.69,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.05,
   "distance": 100
  }
 ],
 "id": "overlay_3C2EB64D_33E9_321F_41BB_0E4ED6D01133",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.05,
   "yaw": -37.69,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -7.4,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4, this.camera_297236C4_3439_D20D_41A9_DD4F2438AEBA); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_26E8DAA0_33F9_3205_41B5_D194FF652E52",
   "pitch": -35.53,
   "yaw": 21.6,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 11.93,
   "distance": 100
  }
 ],
 "id": "overlay_279906F8_33F9_3206_41B4_2A20D8B5D4DE",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 11.93,
   "yaw": 21.6,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -35.53,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB, this.camera_296E06B4_3439_D20E_4195_90268E8483CF); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_244551EE_33F9_2E1A_41C7_E83AE2E14B1D",
   "pitch": -9.91,
   "yaw": 42.21,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.44,
   "distance": 100
  }
 ],
 "id": "overlay_223DBE80_33E9_5206_41B9_E14028392A89",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.44,
   "yaw": 42.21,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0_HS_0_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -9.91,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "enabledInCardboard": true,
 "rollOverDisplay": false,
 "areas": [
  {
   "mapColor": "#FF0000",
   "click": "this.startPanoramaWithCamera(this.panorama_3FDA7377_33DF_520B_41BB_8420B2118E11, this.camera_2968D6AA_3439_D205_41BF_75B13EFF7D32); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea"
  }
 ],
 "class": "HotspotPanoramaOverlay",
 "useHandCursor": true,
 "items": [
  {
   "image": "this.AnimatedImageResource_244501EE_33F9_2E1A_41BE_A94B71B85A80",
   "pitch": -6.9,
   "yaw": -38.93,
   "class": "HotspotPanoramaOverlayImage",
   "hfov": 14.55,
   "distance": 100
  }
 ],
 "id": "overlay_213F5361_33F7_3206_4185_BFD5BE0C275B",
 "data": {
  "label": "Arrow 02c"
 },
 "maps": [
  {
   "hfov": 14.55,
   "yaw": -38.93,
   "image": {
    "levels": [
     {
      "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0_HS_1_0_0_map.gif",
      "width": 26,
      "height": 16,
      "class": "ImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.9,
   "class": "HotspotPanoramaOverlayMap"
  }
 ]
},
{
 "maxHeight": 70,
 "id": "Image_2AAD5265_33DE_F20F_419F_1D8FB830AA3E",
 "paddingLeft": 0,
 "right": "5.34%",
 "propagateClick": false,
 "url": "skin/Image_2AAD5265_33DE_F20F_419F_1D8FB830AA3E.jpg",
 "minHeight": 1,
 "paddingBottom": 0,
 "class": "Image",
 "verticalAlign": "middle",
 "width": "8.309%",
 "paddingRight": 0,
 "minWidth": 1,
 "top": "6.31%",
 "click": "this.setComponentVisibility(this.Container_294575F1_33DB_3607_4188_D78EDE2EEDB6, false, 0, null, null, false)",
 "height": "8.278%",
 "borderSize": 0,
 "shadow": false,
 "horizontalAlign": "center",
 "data": {
  "name": "Image18211"
 },
 "paddingTop": 0,
 "backgroundOpacity": 0,
 "scaleMode": "fit_inside",
 "maxWidth": 70,
 "borderRadius": 0
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_1_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_21935692_33D9_7205_41C5_608ACBC2D917",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_25264332_33E9_320A_41C9_0D31AA06F834",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_2_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_25269332_33E9_320A_41C8_764EF008B38F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC24CB0_33DF_F605_41BA_265845B0EFDB_0_HS_3_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2526E332_33E9_320A_41B1_5CE38F1641DA",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_25278332_33E9_320A_418A_9A307A3EF034",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2446D1EE_33F9_2E1A_41BA_8A2D32A44325",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_2_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2446B1EE_33F9_2E1A_41BB_EA35A3CFA0B0",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC235C7_33DF_360B_41B8_EB745D365E27_0_HS_3_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_244761EE_33F9_2E1A_41BA_8350C399F8AE",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2447F1EE_33F9_2E1A_41BE_8CB21CE84685",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_244781EE_33F9_2E1A_41C6_37D2B165E763",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_2_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_244411EE_33F9_2E1A_41C1_0D3618F3E522",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDA7377_33DF_520B_41BB_8420B2118E11_0_HS_3_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2444D1EE_33F9_2E1A_4178_1B67CC50356D",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_1_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_21926690_33D9_7205_41BF_ED8CBE35B435",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_2_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2773DBF1_33E9_3207_41A1_66E8FCFDBA28",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_3_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_27732BF1_33E9_3207_41B6_3EDED826EB4F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3E4A20FA_33DF_EE05_4192_F9B3BA1E7BF9_0_HS_4_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_27736BF3_33E9_320B_4197_39B0318B3E49",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_25273332_33E9_320A_41BE_7F4F4D0BDB13",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_242215CD_33F9_361E_41AD_C83291AF59B4",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_2_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_242235CD_33F9_361E_41C6_B3EEB31034E6",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FDAB80C_33DF_DE1D_41C1_3367C6A7CFC4_0_HS_3_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2422A5CD_33F9_361E_41B8_24152A3A9F9D",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_2527D332_33E9_320A_41B9_0FC47133018F",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC550C2_33DF_6E0A_41C6_FEBA0CBED932_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_26E8DAA0_33F9_3205_41B5_D194FF652E52",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0_HS_0_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_244551EE_33F9_2E1A_41C7_E83AE2E14B1D",
 "frameDuration": 41
},
{
 "colCount": 4,
 "frameCount": 24,
 "rowCount": 6,
 "levels": [
  {
   "url": "media/panorama_3FC0F898_33DF_5E05_41AE_0A0ACE3292A5_0_HS_1_0.png",
   "width": 400,
   "height": 360,
   "class": "ImageResourceLevel"
  }
 ],
 "class": "AnimatedImageResource",
 "id": "AnimatedImageResource_244501EE_33F9_2E1A_41BE_A94B71B85A80",
 "frameDuration": 41
}],
 "paddingRight": 0,
 "minWidth": 20,
 "mobileMipmappingEnabled": false,
 "borderSize": 0,
 "scrollBarVisible": "rollOver",
 "layout": "absolute",
 "vrPolyfillScale": 0.5,
 "scrollBarColor": "#000000",
 "gap": 10,
 "shadow": false,
 "buttonToggleFullscreen": "this.IconButton_25034493_33E9_760A_41C1_7D2B99C8F069",
 "scripts": {
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "unregisterKey": function(key){  delete window[key]; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "getKey": function(key){  return window[key]; },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "registerKey": function(key, value){  window[key] = value; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "existsKey": function(key){  return key in window; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); }
 },
 "horizontalAlign": "left",
 "data": {
  "name": "Player486"
 },
 "paddingTop": 0,
 "contentOpaque": false,
 "scrollBarMargin": 2,
 "downloadEnabled": false,
 "mouseWheelEnabled": true,
 "scrollBarOpacity": 0.5,
 "borderRadius": 0
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
